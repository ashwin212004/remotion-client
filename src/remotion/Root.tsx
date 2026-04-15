import {Composition} from 'remotion';
import {MyVideo} from './MyVideo';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="my-composition"
        component={MyVideo}
        durationInFrames={100}
        fps={30}
        width={100}
        height={100}
      />
    </>
  );
};