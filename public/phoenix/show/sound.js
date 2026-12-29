(function () {
    'use strict';
    const {track} = window.PhoenixTimeline;
    const base = new URL('../', document.currentScript.src);
    let audio = null;
    let gain = null;
    let source = null;
    let buffer = null;
    let from = 0;
    let begun = 0;
    let clock = 0;
    let moment = 0;

    /* Load the music and decode it without an audio device, before anybody has touched the page */
    async function setReady() {
        const reply = await fetch(new URL(track, base));
        if (!reply.ok) throw new Error('The music of the show is missing');
        buffer = await new OfflineAudioContext(2, 512, 44100).decodeAudioData(await reply.arrayBuffer());
    }

    /* Take the audio device that the gesture of the visitor has opened */
    function setDevice(device) {
        audio = device;
        gain = audio.createGain();
        gain.connect(audio.destination);
    }

    /* Play from the second that is asked for once the device runs, and tell whether it does */
    async function setPlay(call) {
        const own = audio;
        if (!own || !buffer) return false;
        await Promise.race([own.resume().catch(() => {}), new Promise((done) => { setTimeout(done, 1200); })]);
        if (audio !== own || own.state !== 'running') return false;
        const second = Math.min(call(), buffer.duration - 0.01);
        setStop();
        source = audio.createBufferSource();
        source.buffer = buffer;
        source.connect(gain);
        source.start(0, second);
        [from, clock] = [second, second];
        begun = audio.currentTime;
        moment = performance.now();
        return true;
    }

    /* Stop the music and keep it ready to go on */
    function setStop() {
        if (!source) return;
        source.stop();
        source.disconnect();
        source = null;
    }

    /* Let the music come or go softly within the given seconds */
    function setLevel(level, span = 0.12) {
        if (!gain) return;
        gain.gain.cancelScheduledValues(audio.currentTime);
        gain.gain.setTargetAtTime(level, audio.currentTime, span / 3);
    }

    /* Follow what is heard with even steps, the clock of the device repeats a value on many frames */
    function getClock(now) {
        if (source && audio.state !== 'running') setStop();
        if (!source) return null;
        const heard = from + audio.currentTime - begun - (audio.outputLatency || 0);
        const next = clock + Math.max(0, now - moment) / 1000;
        const miss = heard - next;
        moment = now;
        clock = heard <= from ? from : Math.abs(miss) > 0.12 ? heard : next + miss * 0.04;
        return clock;
    }

    /* Give the audio device back, and the decoded music too when nobody will watch again */
    function setRelease(whole) {
        setStop();
        if (audio) audio.close().catch(() => {});
        [audio, gain] = [null, null];
        if (whole) buffer = null;
    }

    window.PhoenixSound = Object.freeze({setReady, setDevice, setPlay, setStop, setLevel, getClock, setRelease});
})();
