import catSvg from '../assets/images/cat.svg';
import '../styles/animations.css';

const speedMap = {
  slow: '1.6s',
  normal: '0.8s',
  fast: '0.4s',
};

export default function DancingCat({ isPlaying, speed }) {
  const duration = speedMap[speed] || speedMap.normal;

  const style = {
    animationDuration: duration,
    animationPlayState: isPlaying ? 'running' : 'paused',
  };

  return (
    <div className="cat-stage">
      <div className="cat-shadow" style={{ animationPlayState: isPlaying ? 'running' : 'paused', animationDuration: duration }} />
      <img
        src={catSvg}
        alt="춤추는 고양이"
        className="dancing-cat"
        style={style}
      />
      <div className="music-notes" style={{ animationPlayState: isPlaying ? 'running' : 'paused' }}>
        <span style={{ animationDelay: '0s' }}>♪</span>
        <span style={{ animationDelay: '0.3s' }}>♫</span>
        <span style={{ animationDelay: '0.6s' }}>♩</span>
        <span style={{ animationDelay: '0.9s' }}>♬</span>
      </div>
    </div>
  );
}
