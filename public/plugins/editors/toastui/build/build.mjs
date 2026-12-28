import { readFileSync, writeFileSync } from 'node:fs'

const file = '../assets/toastui-editor.all.min.js'
const head = '{368:function('
const tail = '},928:function('

// The maker left the editor at 3.2.3 with a DOMPurify of 2021. The option customHTMLSanitizer covers the preview alone, so the current one takes the place of the module inside the bundle
const text = readFileSync(file, 'utf8')
const from = text.indexOf(head)
const to = text.indexOf(tail, from)
if (from < 0 || to < 0 || text.indexOf(head, from + 1) > 0) throw new Error(file + ' is not the bundle of Toast UI 3.2.3: its module 368 is not found')

const lib = readFileSync('node_modules/dompurify/dist/purify.min.js', 'utf8').replace(/\n\/\/# sourceMappingURL=\S+\s*$/, '\n')
writeFileSync(file, text.slice(0, from) + '{368:function(module,exports){\n' + lib + text.slice(to))
console.log('DOMPurify ' + lib.match(/DOMPurify (\d+\.\d+\.\d+)/)[1])
