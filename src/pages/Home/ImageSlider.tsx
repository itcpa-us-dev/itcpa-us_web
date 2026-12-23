import './Home.scss';
import { useState } from 'react';
import MotionToggle from '../../ui/components/MotionToggle';
import IMAGE_1 from '../../assets/images/background_1.webp';
import IMAGE_2 from '../../assets/images/background_2.webp';
import IMAGE_3 from '../../assets/images/background_3.webp';
import IMAGE_4 from '../../assets/images/background_4.webp';
import IMAGE_5 from '../../assets/images/background_5.webp';
import IMAGE_6 from '../../assets/images/background_6.webp';

type ImageSliderProps = {
	direction: 'left' | 'right';
};

const SLIDES = [IMAGE_1, IMAGE_2, IMAGE_3, IMAGE_4, IMAGE_5, IMAGE_6];

/** Decorative photo strip. Hidden from screen readers; the set repeats once so the loop is seamless. */
const ImageSlider = ({ direction }: ImageSliderProps) => {
	const [paused, setPaused] = useState(false);
	return (
		<div
			className={`overflow-hidden relative image-slider image-slider--${direction} ${paused ? 'image-slider--paused' : ''}`}>
			<div className="flex flex-row gap-4 items-center image-slider__content" aria-hidden="true">
				{[...SLIDES, ...SLIDES].map((src, index) => (
					<div key={index} className="flex relative image-slider__content__item overflow-hidden">
						<img
							className="flex image-slider__content__item__image"
							src={src}
							alt=""
							loading="lazy"
							decoding="async"
						/>
					</div>
				))}
			</div>
			<MotionToggle paused={paused} onToggle={() => setPaused(!paused)} />
		</div>
	);
};

export default ImageSlider;
