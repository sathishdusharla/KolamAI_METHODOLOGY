import React from 'react';
import {
  CameraIcon,
  UploadIcon,
  MenuIcon,
  DotGridIcon,
  StrokeIcon,
  SymmetryIcon,
  PlayIcon,
  DownloadIcon,
  ShareIcon,
  RightArrowIcon,
  KolamOnScreen,
} from './Icons';

const FlowchartNode: React.FC<{
  title: string;
  className?: string;
  children: React.ReactNode;
}> = ({ title, className = '', children }) => (
  <div
    className={`bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-gray-200 p-6 flex flex-col items-center text-center w-80 h-[28rem] ${className}`}
  >
    <h2 className="text-xl font-semibold text-gray-800 mb-4">{title}</h2>
    <div className="w-full h-full flex flex-col justify-between items-center">
        {children}
    </div>
  </div>
);

const InputSection: React.FC = () => (
  <FlowchartNode title="Input">
    <div className="flex flex-col items-center">
        <div className="flex space-x-6 text-gray-500 mb-4">
            <CameraIcon className="w-7 h-7" />
            <UploadIcon className="w-7 h-7" />
            <MenuIcon className="w-7 h-7" />
        </div>
        <div className="bg-gray-100 border border-gray-200 rounded-lg p-4 w-full text-center">
            <h3 className="font-medium text-gray-700">Image Preprocessing</h3>
            <p className="text-sm text-gray-500 mt-1">Grayscale, Denoise, Threshold</p>
        </div>
    </div>
    <p className="text-sm text-gray-600 mt-4 px-4">
      User provides an image (JPG, PNG) via upload, camera capture, or sample dataset.
    </p>
  </FlowchartNode>
);

const CoreAnalysisSection: React.FC = () => (
  <FlowchartNode title="Core Analysis Engine" className="border-dashed border-2 border-blue-400">
    <div className="flex flex-col space-y-5 w-full">
      <div className="flex items-center space-x-4">
        <DotGridIcon className="w-10 h-10 text-blue-500 flex-shrink-0" />
        <div className="text-left">
          <h4 className="font-semibold text-gray-700">Dot Grid Detection</h4>
          <p className="text-sm text-gray-500">Detects grids (square, hex, triangular) via Hough Transform, clustering.</p>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <StrokeIcon className="w-10 h-10 text-blue-500 flex-shrink-0" />
        <div className="text-left">
          <h4 className="font-semibold text-gray-700">Stroke Extraction</h4>
          <p className="text-sm text-gray-500">Skeletonization, segmentation & graph data structures.</p>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <SymmetryIcon className="w-10 h-10 text-blue-500 flex-shrink-0" />
        <div className="text-left">
          <h4 className="font-semibold text-gray-700">Symmetry & Motif Recognition</h4>
          <p className="text-sm text-gray-500">Identifies symmetries, motifs & design grammar.</p>
        </div>
      </div>
    </div>
    <div/> 
  </FlowchartNode>
);

const UserInterfaceSection: React.FC = () => (
    <FlowchartNode title="User Interface">
        <div className="w-full h-48 bg-gray-800 rounded-lg border-4 border-gray-600 flex items-center justify-center p-2 mt-2">
            <KolamOnScreen />
        </div>
        <div className="w-full mt-4">
            <div className="flex items-center justify-center space-x-4">
                <PlayIcon className="w-6 h-6 text-blue-600"/>
                <span className="text-sm font-medium text-gray-700">Step-by-Step Animation</span>
                <div className="flex-grow"></div>
                <DownloadIcon className="w-6 h-6 text-gray-500" />
                <ShareIcon className="w-6 h-6 text-gray-500" />
            </div>
        </div>
        <div className="text-center mt-auto">
            <p className="text-sm text-gray-600 px-4 mb-2">
                Vectorized output with analysis report and export options (SVG, PNG, PDF).
            </p>
            <p className="text-xs text-gray-500 bg-gray-100 rounded-md px-3 py-1">
                Grid: <span className="font-mono">Square</span> | Symmetry: <span className="font-mono">Rotational (4x)</span>
            </p>
        </div>
    </FlowchartNode>
);


const Flowchart: React.FC = () => {
  return (
    <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-4">
      <InputSection />
      <RightArrowIcon className="w-12 h-12 text-gray-300 transform rotate-90 lg:rotate-0" />
      <CoreAnalysisSection />
      <RightArrowIcon className="w-12 h-12 text-gray-300 transform rotate-90 lg:rotate-0" />
      <UserInterfaceSection />
    </div>
  );
};

export default Flowchart;