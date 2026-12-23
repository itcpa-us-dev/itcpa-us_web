import './MotionToggle.scss';
import { useAppSelector } from '../../../store';
import { pageData } from '../../../data';

type MotionToggleProps = {
	paused: boolean;
	onToggle: () => void;
};

/** Pause/play button for content that moves by itself. */
const MotionToggle = ({ paused, onToggle }: MotionToggleProps) => {
	const language = useAppSelector((state) => state.theme.language);
	const labels = (language === 'vn' ? pageData.vn : pageData.en).stickyCta;

	return (
		<button
			type="button"
			className={`motion-toggle ${paused ? 'motion-toggle--paused' : ''}`}
			aria-label={paused ? labels.playMotion : labels.pauseMotion}
			onClick={onToggle}
		/>
	);
};

export default MotionToggle;
