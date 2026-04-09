import "./index.css";
import {
  AbsoluteFill,
  Composition,
  Sequence,
} from "remotion";
import {
  FPS,
  SCENE_DURATIONS,
  SCENE_STARTS,
  TOTAL_DURATION,
} from "./scenes/constants";
import { S01Opening } from "./scenes/S01Opening";
import { S02Suspense } from "./scenes/S02Suspense";
import { S03ClaudeCodeAbilities } from "./scenes/S03ClaudeCodeAbilities";
import { S04ClaudeCodeLimits } from "./scenes/S04ClaudeCodeLimits";
import { S05OpenClawIntro } from "./scenes/S05OpenClawIntro";
import { S06CrossPlatform } from "./scenes/S06CrossPlatform";
import { S07MemoryComparison } from "./scenes/S07MemoryComparison";
import { S08ModelFlexibility } from "./scenes/S08ModelFlexibility";
import { S09Ecosystem } from "./scenes/S09Ecosystem";
import { S10Summary } from "./scenes/S10Summary";
import { S11Ending } from "./scenes/S11Ending";

// 完整视频组件：用 Sequence 串联所有场景
const FullVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f0f1a" }}>
      <Sequence from={SCENE_STARTS.S01} durationInFrames={SCENE_DURATIONS.S01}>
        <S01Opening />
      </Sequence>
      <Sequence from={SCENE_STARTS.S02} durationInFrames={SCENE_DURATIONS.S02}>
        <S02Suspense />
      </Sequence>
      <Sequence from={SCENE_STARTS.S03} durationInFrames={SCENE_DURATIONS.S03}>
        <S03ClaudeCodeAbilities />
      </Sequence>
      <Sequence from={SCENE_STARTS.S04} durationInFrames={SCENE_DURATIONS.S04}>
        <S04ClaudeCodeLimits />
      </Sequence>
      <Sequence from={SCENE_STARTS.S05} durationInFrames={SCENE_DURATIONS.S05}>
        <S05OpenClawIntro />
      </Sequence>
      <Sequence from={SCENE_STARTS.S06} durationInFrames={SCENE_DURATIONS.S06}>
        <S06CrossPlatform />
      </Sequence>
      <Sequence from={SCENE_STARTS.S07} durationInFrames={SCENE_DURATIONS.S07}>
        <S07MemoryComparison />
      </Sequence>
      <Sequence from={SCENE_STARTS.S08} durationInFrames={SCENE_DURATIONS.S08}>
        <S08ModelFlexibility />
      </Sequence>
      <Sequence from={SCENE_STARTS.S09} durationInFrames={SCENE_DURATIONS.S09}>
        <S09Ecosystem />
      </Sequence>
      <Sequence from={SCENE_STARTS.S10} durationInFrames={SCENE_DURATIONS.S10}>
        <S10Summary />
      </Sequence>
      <Sequence from={SCENE_STARTS.S11} durationInFrames={SCENE_DURATIONS.S11}>
        <S11Ending />
      </Sequence>
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ClaudeCodeVsOpenClaw"
        component={FullVideo}
        durationInFrames={TOTAL_DURATION}
        fps={FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
