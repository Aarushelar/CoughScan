import { Button, Text, View } from 'react-native';
import {
  useAudioRecorder, useAudioRecorderState, useAudioPlayer,
  RecordingPresets, AudioModule, setAudioModeAsync,
} from 'expo-audio';
import { useState } from 'react';

export default function App() {
  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const state = useAudioRecorderState(recorder);
  const [uri, setUri] = useState<string | null>(null);
  const player = useAudioPlayer(uri);

  async function start() {
    const permission = await AudioModule.requestRecordingPermissionsAsync();
    if (!permission.granted) return;
    await setAudioModeAsync({ allowsRecording: true, playsInSilentMode: true });
    await recorder.prepareToRecordAsync();
    recorder.record();
  }

    async function stop() {
    await recorder.stop();
    await setAudioModeAsync({ allowsRecording: false, playsInSilentMode: true });
    console.log('Saved at:', recorder.uri);
    setUri(recorder.uri);
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24, gap: 16 }}>
      <Text style={{ fontSize: 28 }}>CoughScan</Text>
      <Button
        title={state.isRecording ? 'Stop' : 'Record cough'}
        onPress={state.isRecording ? stop : start}
      />
      <Button
        title="Play"
        disabled={!uri || state.isRecording}
        onPress={async () => { await player.seekTo(0); player.play(); }}
      />
    </View>
  );
}