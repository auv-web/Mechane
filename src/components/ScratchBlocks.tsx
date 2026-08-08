import React from 'react';

const BlockContainer = ({ children }: { children: React.ReactNode }) => (
  <div className="w-full bg-slate-800/50 rounded-xl overflow-x-auto border border-white/10 shadow-lg my-4 py-16 px-8 flex items-center justify-center font-sans font-medium text-[15px] select-none">
    <div className="scale-[1.15] sm:scale-125 origin-center block">
      {children}
    </div>
  </div>
);

// Scratch Blocks have a puzzle-like shape, we can simulate it with CSS styling

const Notch = () => (
  <div className="absolute top-0 left-4 w-6 h-1.5 bg-black/20 rounded-b-md" />
);

const Bump = ({ color }: { color: string }) => (
  <div className={`absolute -bottom-1.5 left-4 w-6 h-1.5 ${color} rounded-b-md`} />
);

export const SpikeMoveBlock = () => (
  <BlockContainer>
    <div className="relative flex bg-[#FF6680] text-white rounded px-3 py-2.5 w-max items-center shadow-[0_2px_0_0_#D94B64] border border-[#D94B64] border-b-0 space-x-2 pb-3">
      <Notch />
      <span>move</span>
      <div className="bg-black/15 shadow-inner rounded px-3 py-1 flex items-center text-sm">
        <span>forward ▾</span>
      </div>
      <span>for</span>
      <div className="bg-white text-black shadow-inner rounded-full px-4 py-1 text-sm font-bold">
        <span>10</span>
      </div>
      <div className="bg-black/15 shadow-inner rounded px-3 py-1 text-sm">
        <span>cm ▾</span>
      </div>
      <Bump color="bg-[#FF6680]" />
    </div>
  </BlockContainer>
);

export const SpikeWaitBlock = () => (
  <BlockContainer>
    <div className="relative flex bg-[#FFB300] text-white rounded px-3 py-2.5 w-max items-center shadow-[0_2px_0_0_#D99600] border border-[#D99600] border-b-0 space-x-2 pb-3">
      <Notch />
      <span>wait until</span>
      <div className="bg-[#00C4FF] shadow-[0_2px_0_0_#00A3D9] border-t border-[rgba(0,196,255,0.5)] rounded-full px-4 py-1 flex items-center space-x-2 ml-2 -my-1 h-8">
        <span>color sensor</span>
        <div className="bg-black/15 shadow-inner rounded px-2 py-0.5 text-xs">
          <span>A ▾</span>
        </div>
        <span>reflection &lt;</span>
        <div className="bg-white text-black shadow-inner rounded-full px-3 py-0.5 text-sm font-bold">
          <span>50</span>
        </div>
      </div>
      <Bump color="bg-[#FFB300]" />
    </div>
  </BlockContainer>
);

export const SpikeIfElseBlock = () => (
  <BlockContainer>
    <div className="flex flex-col w-max">
      <div className="relative flex bg-[#FFB300] text-white rounded-t px-3 py-2 items-center shadow-[0_2px_0_0_#D99600] border border-[#D99600] border-b-0 space-x-2">
        <Notch />
        <span>if</span>
        <div className="bg-[#00C4FF] shadow-[0_2px_0_0_#00A3D9] border-t border-[rgba(0,196,255,0.5)] rounded-full px-3 py-1 flex items-center space-x-2 h-8">
           <span>color</span>
           <div className="bg-black/15 shadow-inner rounded px-2 py-0.5 text-xs"><span>A ▾</span></div>
           <span>is</span>
           <div className="bg-black/15 shadow-inner rounded px-2 py-0.5 text-xs"><span>Red ▾</span></div>
           <span>?</span>
        </div>
        <span>then</span>
      </div>
      <div className="flex">
        <div className="w-5 bg-[#FFB300] border-l border-[#D99600]"></div>
        <div className="flex-1 bg-black/10 p-2 border-l border-black/20 min-h-[32px]">
            {/* inner block */}
            <div className="bg-[#00D092] text-white rounded px-3 py-1 w-max shadow-[0_2px_0_0_#00A876] border border-[#00A876] text-sm">
                beep
            </div>
        </div>
      </div>
      <div className="flex bg-[#FFB300] text-white px-3 py-1.5 items-center shadow-[0_2px_0_0_#D99600] border-x border-[#D99600]">
         <span>else</span>
      </div>
      <div className="flex">
        <div className="w-5 bg-[#FFB300] border-l border-[#D99600]"></div>
        <div className="flex-1 bg-black/10 p-2 border-l border-black/20 min-h-[32px]">
            {/* inner block */}
            <div className="bg-[#FF6680] text-white rounded px-3 py-1 w-max shadow-[0_2px_0_0_#D94B64] border border-[#D94B64] text-sm">
                move forward
            </div>
        </div>
      </div>
      <div className="relative flex bg-[#FFB300] rounded-b h-4 shadow-[0_2px_0_0_#D99600] border border-[#D99600] border-t-0">
         <Bump color="bg-[#FFB300]" />
      </div>
    </div>
  </BlockContainer>
);

export const SpikeMyBlock = () => (
  <BlockContainer>
    <div className="relative flex bg-[#FF6680] text-white rounded-t rounded-b px-3 py-2 max-w-max items-center shadow-[0_2px_0_0_#D94B64] border border-[#D94B64] space-x-2 pb-3 mb-8 rounded-tl-full rounded-tr-sm">
      <span className="font-bold">define</span>
      <span className="text-white">Turn Right</span>
      <div className="bg-black/15 shadow-inner rounded-full px-3 py-1 text-sm border-dashed border border-white/30 text-white/90">
        <span>degrees</span>
      </div>
      <Bump color="bg-[#FF6680]" />
    </div>
  </BlockContainer>
);

export const EV3ActionBlock = () => (
  <BlockContainer>
    <div className="relative flex bg-[#00994D] text-white rounded px-3 py-2 w-max items-center shadow-[0_2px_0_0_#007A3D] border border-[#007A3D] border-b-0 space-x-2 pb-3">
      <Notch />
      <span className="bg-white/20 px-2 py-1 rounded">⚙️ Move Steering</span>
      <div className="bg-white text-black shadow-inner rounded px-3 py-1 text-sm font-bold ml-2">
        <span>0</span> {/* Steering */}
      </div>
      <div className="bg-white text-black shadow-inner rounded px-3 py-1 text-sm font-bold">
        <span>50</span> {/* Power */}
      </div>
      <div className="bg-white text-black shadow-inner rounded px-3 py-1 text-sm font-bold">
        <span>1</span> {/* Duration text */}
      </div>
      <div className="bg-black/15 shadow-inner rounded px-2 py-1 text-sm">
        <span>Rotations ▾</span>
      </div>
      <Bump color="bg-[#00994D]" />
    </div>
  </BlockContainer>
);

export const EV3VariableBlock = () => (
  <BlockContainer>
    <div className="relative flex bg-[#FF8C00] text-white rounded px-3 py-2.5 w-max items-center shadow-[0_2px_0_0_#D97000] border border-[#D97000] border-b-0 space-x-2 pb-3">
      <Notch />
      <span>set</span>
      <div className="bg-black/15 shadow-inner rounded px-3 py-1 text-sm flex items-center">
        <span>LightTarget ▾</span>
      </div>
      <span>to</span>
      <div className="bg-white text-black shadow-inner rounded-full px-4 py-1 text-sm font-bold">
        <span>50</span>
      </div>
      <Bump color="bg-[#FF8C00]" />
    </div>
  </BlockContainer>
);

export const SpikeColorSensorBlock = () => (
  <BlockContainer>
    <div className="relative flex bg-[#FFB300] text-white rounded px-3 py-2.5 w-max items-center shadow-[0_2px_0_0_#D99600] border border-[#D99600] border-b-0 space-x-2 pb-3">
      <Notch />
      <span>wait until</span>
      <div className="bg-[#00C4FF] shadow-[0_2px_0_0_#00A3D9] border-t border-[rgba(0,196,255,0.5)] rounded-full px-4 py-1 flex items-center space-x-2 ml-2 -my-1 h-8">
        <span>color sensor</span>
        <div className="bg-black/15 shadow-inner rounded px-2 py-0.5 text-xs"><span>C ▾</span></div>
        <span>reflection &lt;</span>
        <div className="bg-white text-black shadow-inner rounded-full px-3 py-0.5 text-sm font-bold"><span>50</span></div>
      </div>
      <Bump color="bg-[#FFB300]" />
    </div>
  </BlockContainer>
);

export const SpikeButtonMenuBlock = () => (
  <BlockContainer>
    <div className="flex flex-col w-max">
      <div className="relative flex bg-[#FFAB19] text-white px-4 py-2 items-center shadow-[0_2px_0_0_#D98E10] border border-[#D98E10] border-b-0 space-x-2 rounded-t-[999px] pt-3">
        <span>when</span>
        <div className="bg-black/15 shadow-inner rounded px-2 py-0.5 text-xs"><span>Left ▾</span></div>
        <span>Button pressed</span>
      </div>
      <div className="relative flex bg-[#FF8C00] text-white rounded-b px-3 py-2.5 items-center shadow-[0_2px_0_0_#D97000] border border-[#D97000] border-b-0 border-t-0 space-x-2 pb-3">
        <Notch />
        <span>change</span>
        <div className="bg-black/15 shadow-inner rounded px-3 py-1 text-sm flex items-center"><span>Mission ▾</span></div>
        <span>by</span>
        <div className="bg-white text-black shadow-inner rounded-full px-3 py-0.5 text-sm font-bold"><span>1</span></div>
        <Bump color="bg-[#FF8C00]" />
      </div>
    </div>
  </BlockContainer>
);

export const SpikeStallDetectionBlock = () => (
  <BlockContainer>
    <div className="flex flex-col w-max">
      <div className="relative flex bg-[#FF6680] text-white rounded-t px-3 py-2.5 items-center shadow-[0_2px_0_0_#D94B64] border border-[#D94B64] border-b-0 space-x-2 pb-3">
        <Notch />
        <span>start motor</span>
        <div className="bg-black/15 shadow-inner rounded px-2 py-0.5 text-xs"><span>C ▾</span></div>
        <span>at</span>
        <div className="bg-white text-black shadow-inner rounded-full px-3 py-0.5 text-sm font-bold"><span>50</span></div>
        <span>%</span>
      </div>
      <div className="relative flex bg-[#FFB300] text-white rounded-b px-3 py-2.5 items-center shadow-[0_2px_0_0_#D99600] border border-[#D99600] border-b-0 border-t-0 space-x-2 pb-3">
        <Notch />
        <span>wait until</span>
        <div className="bg-[#00C4FF] shadow-[0_2px_0_0_#00A3D9] rounded-full px-3 py-1 flex items-center space-x-1 h-7">
          <span>motor</span>
          <div className="bg-black/15 rounded px-1.5 py-0.5 text-xs"><span>C ▾</span></div>
          <span>speed =</span>
          <div className="bg-white text-black rounded-full px-2 py-0.5 text-xs font-bold"><span>0</span></div>
        </div>
        <Bump color="bg-[#FFB300]" />
      </div>
    </div>
  </BlockContainer>
);

export const SpikeDataListBlock = () => (
  <BlockContainer>
    <div className="relative flex bg-[#FF8C00] text-white rounded px-3 py-2.5 w-max items-center shadow-[0_2px_0_0_#D97000] border border-[#D97000] border-b-0 space-x-2 pb-3">
      <Notch />
      <span>add</span>
      <div className="bg-[#00C4FF] shadow-[0_2px_0_0_#00A3D9] rounded-full px-3 py-1 flex items-center space-x-1 h-7">
        <span>color reflection of</span>
        <div className="bg-black/15 rounded px-1.5 py-0.5 text-xs"><span>C ▾</span></div>
      </div>
      <span>to</span>
      <div className="bg-black/15 shadow-inner rounded px-3 py-1 text-sm"><span>LightLog ▾</span></div>
      <Bump color="bg-[#FF8C00]" />
    </div>
  </BlockContainer>
);

export const EV3MissionMenuBlock = () => (
  <BlockContainer>
    <div className="flex flex-col w-max">
      <div className="relative flex bg-[#FFB300] text-white rounded-t px-3 py-2 items-center shadow-[0_2px_0_0_#D99600] border border-[#D99600] border-b-0 space-x-2">
        <Notch />
        <span>if</span>
        <div className="bg-[#00C4FF] shadow-[0_2px_0_0_#00A3D9] rounded-full px-3 py-1 flex items-center space-x-1 h-7">
          <div className="bg-[#FF8C00] rounded-full px-2 py-0.5 text-xs font-bold">Mission</div>
          <span>=</span>
          <div className="bg-white text-black rounded-full px-2 py-0.5 text-xs font-bold">1</div>
        </div>
        <span>then</span>
      </div>
      <div className="flex">
        <div className="w-5 bg-[#FFB300] border-l border-[#D99600]" />
        <div className="flex-1 bg-black/10 p-2 border-l border-black/20 min-h-[32px]">
          <div className="bg-[#9966FF] text-white rounded px-3 py-1 w-max shadow-[0_2px_0_0_#7744DD] border border-[#7744DD] text-sm">
            broadcast [Mission_1]
          </div>
        </div>
      </div>
      <div className="relative flex bg-[#FFB300] rounded-b h-4 shadow-[0_2px_0_0_#D99600] border border-[#D99600] border-t-0">
        <Bump color="bg-[#FFB300]" />
      </div>
    </div>
  </BlockContainer>
);

export const EV3LineTrackerBlock = () => (
  <BlockContainer>
    <div className="flex flex-col w-max">
      <div className="relative flex bg-[#FFB300] text-white rounded-t px-3 py-2 items-center shadow-[0_2px_0_0_#D99600] border border-[#D99600] border-b-0 space-x-2">
        <Notch />
        <span>if</span>
        <div className="bg-[#00C4FF] shadow-[0_2px_0_0_#00A3D9] rounded-full px-3 py-1 flex items-center space-x-1 h-7">
          <span>color reflection</span>
          <span>&gt;</span>
          <div className="bg-white text-black rounded-full px-2 py-0.5 text-xs font-bold">50</div>
        </div>
        <span>then</span>
      </div>
      <div className="flex">
        <div className="w-5 bg-[#FFB300] border-l border-[#D99600]" />
        <div className="flex-1 bg-black/10 p-2 border-l border-black/20 min-h-[32px]">
          <div className="flex bg-[#00994D] text-white rounded px-3 py-1.5 w-max shadow-[0_2px_0_0_#007A3D] border border-[#007A3D] text-sm items-center space-x-1">
            <span>move steering</span>
            <div className="bg-white text-black rounded-full px-2 py-0.5 text-xs font-bold">50</div>
            <span>at</span>
            <div className="bg-white text-black rounded-full px-2 py-0.5 text-xs font-bold">30</div>
            <span>%</span>
          </div>
        </div>
      </div>
      <div className="flex bg-[#FFB300] text-white px-3 py-1.5 items-center border-x border-[#D99600]">
        <span>else</span>
      </div>
      <div className="flex">
        <div className="w-5 bg-[#FFB300] border-l border-[#D99600]" />
        <div className="flex-1 bg-black/10 p-2 border-l border-black/20 min-h-[32px]">
          <div className="flex bg-[#00994D] text-white rounded px-3 py-1.5 w-max shadow-[0_2px_0_0_#007A3D] border border-[#007A3D] text-sm items-center space-x-1">
            <span>move steering</span>
            <div className="bg-white text-black rounded-full px-2 py-0.5 text-xs font-bold">-50</div>
            <span>at</span>
            <div className="bg-white text-black rounded-full px-2 py-0.5 text-xs font-bold">30</div>
            <span>%</span>
          </div>
        </div>
      </div>
      <div className="relative flex bg-[#FFB300] rounded-b h-4 shadow-[0_2px_0_0_#D99600] border border-[#D99600] border-t-0">
        <Bump color="bg-[#FFB300]" />
      </div>
    </div>
  </BlockContainer>
);

export const RITiltEventBlock = () => (
  <BlockContainer>
    <div className="flex flex-col w-max">
      <div className="relative flex bg-[#FFAB19] text-white px-4 py-2 items-center shadow-[0_2px_0_0_#D98E10] border border-[#D98E10] border-b-0 space-x-2 rounded-t-[999px] pt-3">
        <span>when Hub tilted</span>
        <div className="bg-black/15 shadow-inner rounded px-2 py-0.5 text-xs"><span>Front ▾</span></div>
      </div>
      <div className="relative flex bg-[#FF6680] text-white rounded-b px-3 py-2.5 items-center shadow-[0_2px_0_0_#D94B64] border border-[#D94B64] border-b-0 border-t-0 space-x-2 pb-3">
        <Notch />
        <span>start motor</span>
        <div className="bg-black/15 shadow-inner rounded px-2 py-0.5 text-xs"><span>A ▾</span></div>
        <span>at</span>
        <div className="bg-white text-black shadow-inner rounded-full px-3 py-0.5 text-sm font-bold"><span>50</span></div>
        <span>%</span>
        <Bump color="bg-[#FF6680]" />
      </div>
    </div>
  </BlockContainer>
);

export const RILightMatrixBlock = () => {
  const pixels = [1,0,0,0,1, 0,1,0,1,0, 0,0,1,0,0, 0,1,0,1,0, 1,0,0,0,1];
  return (
    <BlockContainer>
      <div className="relative flex flex-col bg-[#9966FF] text-white rounded px-3 py-2.5 w-max shadow-[0_2px_0_0_#7744DD] border border-[#7744DD] border-b-0 pb-3 space-y-2">
        <Notch />
        <span>show image</span>
        <div className="grid grid-cols-5 gap-1 bg-black/20 p-2 rounded">
          {pixels.map((on, i) => (
            <div key={i} className={`w-5 h-5 rounded-sm ${on ? 'bg-yellow-300' : 'bg-black/40'}`} />
          ))}
        </div>
        <Bump color="bg-[#9966FF]" />
      </div>
    </BlockContainer>
  );
};

export const RIDistanceTriggerBlock = () => (
  <BlockContainer>
    <div className="relative flex bg-[#FFB300] text-white rounded px-3 py-2.5 w-max items-center shadow-[0_2px_0_0_#D99600] border border-[#D99600] border-b-0 space-x-2 pb-3">
      <Notch />
      <span>wait until</span>
      <div className="bg-[#00C4FF] shadow-[0_2px_0_0_#00A3D9] border-t border-[rgba(0,196,255,0.5)] rounded-full px-4 py-1 flex items-center space-x-2 ml-2 -my-1 h-8">
        <span>distance in</span>
        <div className="bg-black/15 shadow-inner rounded px-2 py-0.5 text-xs"><span>cm ▾</span></div>
        <span>&lt;</span>
        <div className="bg-white text-black shadow-inner rounded-full px-3 py-0.5 text-sm font-bold"><span>15</span></div>
      </div>
      <Bump color="bg-[#FFB300]" />
    </div>
  </BlockContainer>
);
