# Author: Eduard Laas
# 2005 - 2027 SLAED
# License: MIT
# Website: slaed.net

# The window of a release: one button runs release.php, sign.php and rehearse.php in their order; the key password goes to the input of sign.php and nowhere else

Set-StrictMode -Version 2
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName PresentationFramework
$root = Split-Path -Parent $PSScriptRoot
$conf = Join-Path $PSScriptRoot '.env'
[Environment]::CurrentDirectory = $root

# The steps of each action; the state of the release names the action that comes next
$plans = @{
    Make = @('Key', 'Make', 'Sign', 'Test')
    Sign = @('Key', 'Sign', 'Test')
    Test = @('Test')
    Send = @('Send')
    Renew = @('Key', 'Sign', 'Send')
}

# Words of a refusal as the tools print them and the text of release.xaml that explains it; the first that fits counts
$fails = [ordered]@{
    'no key file at ' = 'ErFile'
    ' key, not the ' = 'ErRole'
    'wrong password for ' = 'ErPass'
    ' is damaged' = 'ErKey'
    ' does not hold the key it names' = 'ErKey'
    ' is not the primary key in force' = 'ErForce'
    'signing needs the extension sodium' = 'ErSodium'
    'the tree is not clean' = 'ErDirty'
    ' is on origin already' = 'ErTaken'
    ' is not above the release ' = 'ErLower'
    'ls-remote' = 'ErNet'
    'README.md does not publish the fingerprint' = 'ErPrint'
    'the rehearsal of ' = 'ErRed'
    'tools/.env names no SLAED_SFTP=' = 'ErConf'
    ' takes no release, its module is off' = 'ErOff'
    'ssh: ' = 'ErSite'
    'sftp: ' = 'ErSite'
    ' came back from the master' = 'ErSite'
    'gh release: ' = 'ErHub'
    ' came back from GitHub' = 'ErHub'
    'SQLSTATE[HY000] [2002]' = 'ErBase'
}

# What the window remembers between two events
$now = @{ Job = $null; State = $null; Goal = ''; Want = ''; Run = ''; Plan = New-Object Collections.Queue; Step = ''; Time = Get-Date; Tick = 0
    Busy = $true; Fail = $null; Key = $false; Hub = $false; Fresh = $false; Max = ''; Page = 0; Wide = $false; Then = $null }

# A text of release.xaml by its key, with the values in its places
function Get-Text([string]$Key, [object[]]$Vals = @()) {
    return [string]::Format([string]$win.Resources[$Key], $Vals)
}

# A Unix time as a day
function Get-Day([long]$Time) {
    return [DateTimeOffset]::FromUnixTimeSeconds($Time).LocalDateTime.ToString('dd.MM.yyyy')
}

# How long the running step has taken
function Get-Took {
    $span = (Get-Date) - $now.Time
    return '{0}:{1:00}' -f [Math]::Floor($span.TotalMinutes), $span.Seconds
}

# One value of tools/.env, read the way the tools read it
function Get-Conf([string]$Name) {
    if ([IO.File]::Exists($conf) -and [IO.File]::ReadAllText($conf) -match ('(?m)^' + $Name + '=(.*)$')) { return $Matches[1].Trim(" `t`r`"'".ToCharArray()) }
    return ''
}

# Keep the path of the key file in tools/.env, every other line stays as it is
function Save-Key {
    $file = $ui.File.Text.Trim()
    if ($file -eq '' -or $file -eq (Get-Conf 'SLAED_KEY')) { return }
    $text = if ([IO.File]::Exists($conf)) { [IO.File]::ReadAllText($conf) } else { '' }
    $rest = $text -split "`n" | Where-Object { $_ -notmatch '^SLAED_KEY=' -and $_.Trim() }
    [IO.File]::WriteAllText($conf, ((@("SLAED_KEY=$file") + $rest) -join "`n") + "`n", (New-Object Text.UTF8Encoding $false))
}

# One line for the log, without the questions of sign.php that stand before its answer when nobody sees a console
function Add-Log([string]$Line) {
    $text = $Line -replace '^Is this the release you give your go for\? \[y/N\] ' -replace '^Password of the primary key: '
    if ($text -eq '' -and $Line -ne '') { return }
    $ui.Log.AppendText($text + "`n")
    $ui.Log.ScrollToEnd()
}

# Put the mark of a line, wait, run, done or fail, and the words beside it; a line that waits says what it does
function Set-Step([string]$Name, [string]$Mark, [string]$Text = (Get-Text ($Name + 'Wait'))) {
    $ui[$Name + 'Mark'].Tag = $Mark
    $ui[$Name + 'Text'].Tag = $Mark
    $ui[$Name + 'Text'].Text = $Text
}

# Mark the three steps of the window, each now, done or an empty string for one that waits
function Set-Cards([string]$One, [string]$Two, [string]$Three) {
    $ui.Card1.Tag = $One
    $ui.Card2.Tag = $Two
    $ui.Card3.Tag = $Three
}

# Start a tool of this folder without a console; the bytes of $Feed are its input and are wiped here, $Then takes its exit code and output
function Start-Tool([string[]]$Words, [byte[]]$Feed, [scriptblock]$Then) {
    $info = New-Object Diagnostics.ProcessStartInfo
    $info.FileName = $php
    $info.Arguments = (@('-d', 'opcache.enable_cli=0') + $Words | ForEach-Object { '"' + $_ + '"' }) -join ' '
    $info.WorkingDirectory = $root
    $info.UseShellExecute = $false
    $info.CreateNoWindow = $true
    $info.RedirectStandardInput = $info.RedirectStandardOutput = $info.RedirectStandardError = $true
    $info.StandardOutputEncoding = $info.StandardErrorEncoding = New-Object Text.UTF8Encoding $false
    $proc = [Diagnostics.Process]::Start($info)
    try {
        $proc.StandardInput.BaseStream.Write($Feed, 0, $Feed.Length)
        $proc.StandardInput.Close()
    } catch [IO.IOException] {
        Add-Log $_.Exception.Message
    }
    [Array]::Clear($Feed, 0, $Feed.Length)
    $pipes = foreach ($read in $proc.StandardOutput, $proc.StandardError) { @{ Read = $read; Task = $read.ReadLineAsync() } }
    $now.Job = @{ Proc = $proc; Pipes = $pipes; Lines = New-Object Collections.Generic.List[string]; Then = $Then; End = $null }
}

# Take what the running tool has written since the last tick; once it has ended and its pipes are empty, hand its answer over
function Read-Tool {
    $job = $now.Job
    $open = $false
    foreach ($pipe in $job.Pipes) {
        while ($pipe.Task -and $pipe.Task.IsCompleted) {
            $line = $pipe.Task.Result
            if ($null -eq $line) { $pipe.Task = $null; break }
            $job.Lines.Add($line)
            if ($now.Step) { Add-Log $line }
            $pipe.Task = $pipe.Read.ReadLineAsync()
        }
        if ($pipe.Task) { $open = $true }
    }
    if (-not $job.Proc.HasExited) { return }
    if (-not $job.End) { $job.End = Get-Date }
    if ($open -and ((Get-Date) - $job.End).TotalSeconds -lt 3) { return }
    $now.Job = $null
    & $job.Then $job.Proc.ExitCode ($job.Lines -join "`n")
}

# The code pages a password may have been typed in when the key was made: UTF-8 from a pipe, the OEM page from a Windows console, the ANSI page from an old editor
function Get-Pages {
    $nls = Get-ItemProperty 'HKLM:\SYSTEM\CurrentControlSet\Control\Nls\CodePage'
    return @(65001, [int]$nls.OEMCP, [int]$nls.ACP | Select-Object -Unique)
}

# The input of sign.php as bytes: $Head, the password in the code page in question and a line end; the copies made on the way are wiped
function Get-Feed([string]$Head) {
    $pass = $ui.Pass.SecurePassword
    $chars = New-Object char[] $pass.Length
    $ptr = [Runtime.InteropServices.Marshal]::SecureStringToGlobalAllocUnicode($pass)
    [Runtime.InteropServices.Marshal]::Copy($ptr, $chars, 0, $chars.Length)
    [Runtime.InteropServices.Marshal]::ZeroFreeGlobalAllocUnicode($ptr)
    $now.Wide = [Text.Encoding]::UTF8.GetByteCount($chars) -ne $chars.Length
    $data = [Text.Encoding]::GetEncoding((Get-Pages)[$now.Page]).GetBytes($chars)
    $feed = New-Object byte[] ($Head.Length + $data.Length + 1)
    [Text.Encoding]::ASCII.GetBytes($Head).CopyTo($feed, 0)
    $data.CopyTo($feed, $Head.Length)
    $feed[$feed.Length - 1] = 10
    [Array]::Clear($chars, 0, $chars.Length)
    [Array]::Clear($data, 0, $data.Length)
    return , $feed
}

# The action that comes next for the release, or an empty string while something outside the window has to happen first
function Get-Goal {
    $state = $now.State
    if (-not $state -or $null -eq $state.origin -or ($state.origin -and -not $state.signed)) { return '' }
    if ($state.origin -and $state.sent) { return 'Renew' }
    if ($state.origin) { return 'Send' }
    if ($state.built -ne $state.commit) { return $(if ($state.dirty) { '' } else { 'Make' }) }
    if (-not $state.signed) { return 'Sign' }
    return $(if ($state.green) { 'Send' } else { 'Test' })
}

# Whether the state still allows an action; a release that is not public yet can always be built again from a clean folder
function Test-Goal([string]$Goal) {
    return (Get-Goal) -eq $Goal -or ($Goal -eq 'Make' -and $now.State -and $now.State.origin -eq $false -and -not $now.State.dirty)
}

# Whether an action has what it needs: the key with its password to sign, a master that takes the release to publish
function Test-Needs([string]$Goal) {
    if (-not $Goal) { return $false }
    if ($plans[$Goal] -contains 'Key' -and (-not [IO.File]::Exists($ui.File.Text.Trim()) -or $ui.Pass.SecurePassword.Length -eq 0)) { return $false }
    return $now.Hub -or $plans[$Goal] -notcontains 'Send'
}

# The text of release.xaml that says where the release stands
function Get-Note {
    $state = $now.State
    if (-not $state) { return 'StFail' }
    if ($now.Fail) { return 'StStop' }
    if ($null -eq $state.origin) { return 'StNet' }
    if ($state.origin) {
        if (-not $state.signed) { return 'StAway' }
        if (-not $state.sent) { return 'StHalf' }
        if ($now.Fresh) { return 'StFresh' }
        return $(if ($state.expires - [DateTimeOffset]::Now.ToUnixTimeSeconds() -lt 10 * 86400) { 'StRenew' } else { 'StSent' })
    }
    if ($state.built -ne $state.commit) { return $(if ($state.dirty) { 'StDirty' } elseif ($state.built) { 'StOld' } else { 'StNone' }) }
    if (-not $state.signed) { return 'StMade' }
    return $(if ($state.green) { 'StReady' } else { 'StSign' })
}

# Show the release as release.php describes it: the version, what comes next, the lines of the steps and whether slaed.net is ready
function Show-State {
    $state = $now.State
    $note = Get-Note
    $day = if ($state -and $state.expires) { Get-Day $state.expires } else { '' }
    $ui.Note.Text = Get-Text $note $day
    $ui.Note.Tag = if ($note -in 'StReady', 'StSent', 'StFresh') { 'good' } elseif ($note -in 'StNone', 'StOld', 'StMade', 'StSign') { '' } else { 'warn' }
    $now.Goal = Get-Goal
    if ($state) {
        $ui.Ver.Text = 'SLAED CMS ' + $state.version
        $ui.Info.Text = Get-Text 'Commit' $state.commit.Substring(0, 7), ([datetime]$state.date).ToString('dd.MM.yyyy'), $state.text
        $here = $state.built -and ($state.origin -or $state.built -eq $state.commit)
        $sent = $state.origin -and $state.sent
        $size = ($state.size / 1MB).ToString('0.0', [Globalization.CultureInfo]::GetCultureInfo('ru-RU'))
        if ($now.Key) { Set-Step 'Key' 'done' (Get-Text 'KeyGood') } else { Set-Step 'Key' 'wait' }
        if ($here) { Set-Step 'Make' 'done' (Get-Text 'MakeGood' $size) } else { Set-Step 'Make' 'wait' }
        if ($here -and $state.signed) { Set-Step 'Sign' 'done' (Get-Text 'SignGood' $day) } else { Set-Step 'Sign' 'wait' }
        if ($here -and $state.green) { Set-Step 'Test' 'done' (Get-Text 'TestGood') } else { Set-Step 'Test' 'wait' }
        if ($sent) { Set-Step 'Send' 'done' (Get-Text 'SendGood') } else { Set-Step 'Send' 'wait' }
        if ($here) { $ui.Fix.IsChecked = $state.security }
        $one = if ($note -eq 'StRenew' -or $now.Goal -in 'Make', 'Sign', 'Test') { 'now' } elseif ($now.Goal) { 'done' } else { '' }
        Set-Cards $one $(if ($now.Goal -eq 'Send') { 'now' } elseif ($sent) { 'done' } else { '' }) $(if ($now.Fresh) { 'now' } else { '' })
        $hub = if (-not (Get-Conf 'SLAED_SFTP') -or -not (Get-Conf 'SLAED_SFTP_PATH')) { 'HubConf' } elseif ($null -eq $state.master) { 'HubNone' } else { 'HubOff' }
        $now.Hub = $hub -eq 'HubOff' -and $state.master
        $ui.Hub.Text = Get-Text $(if ($now.Hub) { 'HubGood' } else { $hub })
        $ui.Hub.Tag = if ($now.Hub) { 'good' } else { 'warn' }
    }
    if ($now.Fail) { Set-Step $now.Fail.Step 'fail' $now.Fail.Text }
    $ui.Bar.ProgressState = if ($now.Fail) { 'Error' } else { 'None' }
    $ui.Bar.ProgressValue = 1
    Set-Ready
}

# Open the fields and buttons that make sense at this moment and say whether the key file is there
function Set-Ready {
    $free = -not $now.Busy -and $ui.Ask.Visibility -ne 'Visible'
    $file = $ui.File.Text.Trim()
    $have = [IO.File]::Exists($file)
    $ui.FileHint.Text = Get-Text $(if ($have) { 'FileGood' } elseif ($file) { 'FileMiss' } else { 'FileNone' })
    $ui.FileHint.Tag = if ($have) { 'good' } else { 'warn' }
    foreach ($name in 'File', 'Pick', 'Pass') { $ui[$name].IsEnabled = $free }
    $ui.Go.Content = Get-Text ('Go' + $(if ($now.Goal -in 'Sign', 'Test', 'Renew') { $now.Goal } else { 'Make' }))
    $ui.Go.Visibility = if ($now.Goal -eq 'Send') { 'Collapsed' } else { 'Visible' }
    $ui.Go.IsEnabled = $free -and $now.Goal -ne 'Send' -and (Test-Needs $now.Goal)
    $ui.Send.IsEnabled = $free -and $now.Goal -eq 'Send' -and (Test-Needs 'Send')
    $ui.Again.Visibility = if ($now.Goal -ne 'Make' -and (Test-Goal 'Make')) { 'Visible' } else { 'Collapsed' }
    $ui.Again.IsEnabled = $free -and (Test-Needs 'Make')
    $ui.Fix.IsEnabled = $free -and (Test-Goal 'Make')
}

# Ask a question inside the window; $Then runs after a yes, and a no ends what was running
function Show-Ask([string]$Text, [string]$Label, [scriptblock]$Then) {
    $ui.AskText.Text = $Text
    $ui.AskYes.Content = $Label
    $now.Then = $Then
    $ui.Ask.Visibility = 'Visible'
    Set-Ready
    [void]$ui.AskNo.Focus()
}

# Take the question away after a no and end what was running
function Close-Ask {
    $ui.Ask.Visibility = 'Collapsed'
    $now.Plan.Clear()
    if ($now.Step) { Start-Next } else { Set-Ready }
}

# Ask release.php where the release stands; an action in $now.Want starts when the answer still allows it
function Start-State {
    Start-Tool @('tools/release.php', 'state') @() {
        param([int]$Code, [string]$Text)
        $line = $Text -split "`n" | Where-Object { $_ -like '{*' } | Select-Object -Last 1
        $now.State = if ($Code -eq 0 -and $line) { $line | ConvertFrom-Json } else { $null }
        if (-not $now.State) { Add-Log $Text; $ui.LogOpen.IsChecked = $true }
        $goal = $now.Want
        $now.Want = ''
        if ($goal -and (Test-Goal $goal)) { Start-Plan $goal; return }
        $now.Busy = $false
        Show-State
    }
}

# Begin an action: everything waits for a fresh state, as a commit may have come since the last one
function Start-Goal([string]$Goal) {
    $now.Busy = $true
    $now.Fail = $null
    $now.Fresh = $false
    $now.Want = $Goal
    Save-Key
    Set-Ready
    Start-State
}

# Line up the steps of an action and start the first
function Start-Plan([string]$Goal) {
    $now.Run = $Goal
    $now.Max = ''
    $now.Page = 0
    $now.Plan.Clear()
    foreach ($name in $plans[$Goal]) { $now.Plan.Enqueue($name); Set-Step $name 'wait' }
    $ui.Note.Text = Get-Text 'StRun'
    $ui.Note.Tag = ''
    $ui.Bar.ProgressState = 'Indeterminate'
    Start-Next
}

# Start the next step of the line, or show what has come of the action once the line is empty
function Start-Next {
    $now.Step = ''
    if ($now.Plan.Count -eq 0) { Start-State; return }
    $now.Step = $now.Plan.Dequeue()
    Start-Step
}

# Run the tool of the current step
function Start-Step {
    $ver = $now.State.version
    $key = '--key=' + $ui.File.Text.Trim()
    $feed = New-Object byte[] 0
    switch ($now.Step) {
        'Key' { $words = @('tools/sign.php', '--check', $key); $feed = Get-Feed '' }
        'Make' { $words = @('tools/release.php', 'build', "v$ver", '--tag') + @(if ($ui.Fix.IsChecked) { '--security' }) + @(if ($now.Max) { '--max=' + $now.Max }) }
        'Sign' { $words = @('tools/sign.php') + @(if ($now.Run -eq 'Renew') { '--refresh' }) + @($ver, $key); $feed = Get-Feed "y`n" }
        'Test' { $words = @('tools/rehearse.php', "v$ver") }
        'Send' { $words = @('tools/release.php', 'publish', "v$ver") }
    }
    $now.Time = Get-Date
    Set-Step $now.Step 'run' (Get-Text 'Runs' (Get-Took))
    if ($now.Step -eq 'Send') { Set-Cards 'done' 'now' '' } else { Set-Cards 'now' '' '' }
    Add-Log ('> php ' + ($words -join ' '))
    Start-Tool $words $feed { param([int]$Code, [string]$Text) Stop-Step $Code $Text }
}

# Judge a finished step: go on, try the password in the next code page, ask about the size of the archive, or stop with the reason
function Stop-Step([int]$Code, [string]$Text) {
    $name = $now.Step
    if ($Code -eq 0) {
        Set-Step $name 'done' (Get-Text 'Took' (Get-Took))
        if ($name -eq 'Key') { $now.Key = $true }
        if ($name -eq 'Sign') { $ui.Pass.Clear() }
        if ($name -eq 'Send') { $now.Fresh = $true }
        Start-Next
        return
    }
    if ($name -eq 'Key' -and $now.Wide -and $Text.Contains('wrong password for ') -and $now.Page + 1 -lt (Get-Pages).Count) {
        $now.Page++
        Start-Step
        return
    }
    if ($name -eq 'Make' -and $Text -match 'the full archive (?:grew from ([\d.]+) to|is) ([\d.]+) MB[,;] (?:pass|confirm the size with) --max') {
        $size = $Matches[2].Replace('.', ',')
        $ask = if ($Matches[1]) { Get-Text 'AskGrow' $Matches[1].Replace('.', ','), $size } else { Get-Text 'AskFirst' $size }
        $now.Max = [string]([Math]::Floor([double]::Parse($Matches[2], [Globalization.CultureInfo]::InvariantCulture)) + 1)
        Set-Step $name 'wait' (Get-Text 'Waits')
        Show-Ask $ask (Get-Text 'YesSize') { Start-Step }
        return
    }
    $why = $fails.Keys | Where-Object { $Text.Contains($_) } | Select-Object -First 1
    $now.Fail = @{ Step = $name; Text = Get-Text $(if ($why) { $fails[$why] } else { 'ErOther' }) }
    $ui.LogOpen.IsChecked = $true
    $now.Plan.Clear()
    Start-Next
    if ($name -eq 'Key') { $ui.Pass.SelectAll() }
}

try {
    $mark = [IO.File]::ReadAllText((Join-Path $PSScriptRoot 'release.xaml'))
    $win = [Windows.Markup.XamlReader]::Parse($mark)
    $ui = @{}
    foreach ($hit in [regex]::Matches($mark, 'x:Name="(\w+)"')) { $ui[$hit.Groups[1].Value] = $win.FindName($hit.Groups[1].Value) }
    $look = Get-ItemProperty 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Themes\Personalize' -ErrorAction SilentlyContinue
    $dark = [bool]($look -and $look.PSObject.Properties['AppsUseLightTheme'] -and $look.AppsUseLightTheme -eq 0)
    $win.Resources.MergedDictionaries.Add($win.Resources[$(if ($dark) { 'Dark' } else { 'Light' })])
    Add-Type -Namespace Slaed -Name Frame -MemberDefinition '[DllImport("dwmapi.dll")] public static extern int DwmSetWindowAttribute(IntPtr wnd, int attr, ref int val, int size);'
    $win.Add_SourceInitialized({
        $val = [int]$dark
        [void][Slaed.Frame]::DwmSetWindowAttribute((New-Object Windows.Interop.WindowInteropHelper $win).Handle, 20, [ref]$val, 4)
    })
    $logo = [IO.File]::ReadAllText((Join-Path $root 'public\templates\admin\images\logos\slaed-logo-mark-solid-blue.svg'))
    $ui.Logo.Data = [Windows.Media.Geometry]::Parse(([regex]::Matches($logo, ' d="([^"]+)"') | ForEach-Object { $_.Groups[1].Value }) -join ' ')
    $win.Icon = [Windows.Media.Imaging.BitmapFrame]::Create((New-Object Uri (Join-Path $root 'public\favicon.ico')))
    $win.MaxHeight = [Windows.SystemParameters]::WorkArea.Height
    $find = Get-Command php.exe -ErrorAction SilentlyContinue | Select-Object -First 1
    if (-not $find) { throw (Get-Text 'NoPhp') }
    $php = $find.Source
    try { [Console]::InputEncoding = New-Object Text.UTF8Encoding $false } catch [IO.IOException] { $null = $_ }
    $ui.File.Text = Get-Conf 'SLAED_KEY'
    $ui.Note.Text = Get-Text 'StLoad'
    foreach ($name in 'Key', 'Make', 'Sign', 'Test', 'Send') { Set-Step $name 'wait' }
    $ui.File.Add_TextChanged({ if (-not $now.Busy) { Set-Ready } })
    $ui.Pass.Add_PasswordChanged({
        if ($now.Busy) { return }
        if ($now.Key) { $now.Key = $false; Set-Step 'Key' 'wait' }
        Set-Ready
    })
    $ui.Pick.Add_Click({
        $pick = New-Object Microsoft.Win32.OpenFileDialog
        $pick.Title = Get-Text 'FilePick'
        $pick.Filter = (Get-Text 'FileKind') + ' (*.key)|*.key|*.*|*.*'
        if ($pick.ShowDialog($win)) { $ui.File.Text = $pick.FileName.Replace('\', '/') }
    })
    $ui.Go.Add_Click({ Start-Goal $now.Goal })
    $ui.Send.Add_Click({ Show-Ask (Get-Text 'AskSend' $now.State.version) (Get-Text 'GoSend') { Start-Goal 'Send' } })
    $ui.Again.Add_Click({ Start-Goal 'Make' })
    $ui.AskYes.Add_Click({ $ui.Ask.Visibility = 'Collapsed'; Set-Ready; & $now.Then })
    $ui.AskNo.Add_Click({ Close-Ask })
    $win.Add_PreviewKeyDown({ param($from, $call) if ($call.Key -eq 'Escape' -and $ui.Ask.Visibility -eq 'Visible') { Close-Ask } })
    $ui.Copy.Add_Click({ if ($ui.Log.Text) { [Windows.Clipboard]::SetText($ui.Log.Text) } })
    $win.Add_Activated({ if (-not $now.Busy -and -not $now.Job -and -not ($now.Goal -and $now.Hub)) { Start-State } })
    $win.Add_Closing({ param($from, $call) if ($now.Job -and $now.Step) { $call.Cancel = $true } })
    $win.Add_SizeChanged({
        $area = [Windows.SystemParameters]::WorkArea
        if ($win.Left -lt $area.Left -or $win.Left -ge $area.Right) { return }
        $win.Left = [Math]::Max($area.Left, [Math]::Min($win.Left, $area.Right - $win.ActualWidth))
        $win.Top = [Math]::Max($area.Top, [Math]::Min($win.Top, $area.Bottom - $win.ActualHeight))
    })
    $win.Dispatcher.Add_UnhandledException({
        param($from, $call)
        $call.Handled = $true
        Add-Log $call.Exception.ToString()
        $ui.LogOpen.IsChecked = $true
    })
    $clock = New-Object Windows.Threading.DispatcherTimer
    $clock.Interval = [TimeSpan]::FromMilliseconds(150)
    $clock.Add_Tick({
        if ($now.Job) {
            if ($now.Step) { $ui[$now.Step + 'Text'].Text = Get-Text 'Runs' (Get-Took) }
            Read-Tool
        } elseif (++$now.Tick % 7 -eq 0) { Set-Ready }
    })
    $clock.Start()
    Set-Ready
    [void]$ui.Pass.Focus()
    Start-State
    [void]$win.ShowDialog()
} catch {
    [void][Windows.MessageBox]::Show($_.Exception.Message, 'SLAED CMS', 'OK', 'Error')
}
