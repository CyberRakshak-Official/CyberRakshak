// ONNX Runtime configuration
ort.env.wasm.wasmPaths = "libs/";
ort.env.wasm.numThreads = 1;
// 4. VOICE CLONING - AUDIO PREPROCESSING

async function checkVoice() {
    const file = document.getElementById("voiceFile").files[0];
    const result = document.getElementById("voiceResult");

    if (!file) {
        alert("Please upload an audio file.");
        return;
    }

    try {
        result.innerText = "Processing audio...";

        const AudioCtx =
            window.AudioContext || window.webkitAudioContext;

        const audioContext = new AudioCtx();

        const buffer = await audioContext.decodeAudioData(
            await file.arrayBuffer()
        );

        // Convert to mono
        const mono = new Float32Array(buffer.length);

        for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
            const data = buffer.getChannelData(channel);

            for (let i = 0; i < mono.length; i++) {
                mono[i] += data[i] / buffer.numberOfChannels;
            }
        }

        // Resample to 16 kHz
        const sourceRate = buffer.sampleRate;
        const targetRate = 16000;

        const outputLength = Math.floor(
            mono.length * targetRate / sourceRate
        );

        const resampled = new Float32Array(outputLength);

        for (let i = 0; i < outputLength; i++) {
            const position = i * sourceRate / targetRate;
            const index = Math.floor(position);
            const fraction = position - index;

            const first = mono[index] || 0;
            const second = mono[index + 1] || 0;

            resampled[i] = first + fraction * (second - first);
        }

        // Prepare 3-second sample
        const sample = new Float32Array(48000);
        sample.set(resampled.subarray(0, 48000));

        // Normalize audio
        let mean = 0;

        for (let i = 0; i < sample.length; i++) {
            mean += sample[i];
        }

        mean /= sample.length;

        let variance = 0;

        for (let i = 0; i < sample.length; i++) {
            variance += (sample[i] - mean) ** 2;
        }

        variance /= sample.length;

        const std = Math.sqrt(variance + 1e-5);

        for (let i = 0; i < sample.length; i++) {
            sample[i] = (sample[i] - mean) / std;
        }

        await audioContext.close();

        window.cyberRakshakAudioSample = sample;

        result.innerText =
            "Audio preprocessing completed successfully!\n" +
            "File: " + file.name + "\n" +
            "Format: Mono, 16 kHz\n" +
            "Sample length: 3 seconds\n" +
            "AI prediction: Model inference is not connected yet.";

    } catch (error) {
        result.innerText =
            "Audio processing failed: " + error.message;

        console.error(error);
    }
}
