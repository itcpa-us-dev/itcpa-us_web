import { useState } from 'react';
import { pageData } from '../../data';
import { useAppSelector } from '../../store';
import Button from '../../ui/components/Button/Button';
import Icon from '../../ui/components/Icon';
import { useReveal } from '../../utils/Reveal';

/** Documents to gather for an individual return, shown before the visitor books anything. */
const Checklist = () => {
	const { ref, inView } = useReveal();
	const language = useAppSelector((state) => state.theme.language);
	const checklist = (language === 'vn' ? pageData.vn : pageData.en).checklist;
	const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

	const handleCopy = async () => {
		const text = checklist.groups
			.map((g) => [g.title, ...g.items.map((i) => `- ${i.name} ${i.detail}`)].join('\n'))
			.join('\n\n');
		try {
			await navigator.clipboard.writeText(text);
			setCopyStatus('copied');
		} catch {
			setCopyStatus('failed');
		}
	};

	return (
		<section
			id="checklist"
			className={`checklist ${inView ? 'is-shown' : ''}`}
			ref={ref}
			aria-labelledby="checklist-title">
			<p className="eyebrow reveal">{checklist.label}</p>
			<div className="checklist__header">
				<h2 id="checklist-title" className="section-title checklist__title">
					<span className="reveal" style={{ '--d': '80ms' } as React.CSSProperties}>
						{checklist.title1}
					</span>
					<span
						className="section-title__accent reveal"
						style={{ '--d': '160ms' } as React.CSSProperties}>
						{checklist.title2}
					</span>
				</h2>
				<p
					className="font-heading checklist__description reveal"
					style={{ '--d': '240ms' } as React.CSSProperties}>
					{checklist.description}
				</p>
			</div>
			<ul className="checklist__groups">
				{checklist.groups.map((group, index) => (
					<li
						key={group.id}
						className="checklist__group reveal"
						style={{ '--d': `${240 + index * 100}ms` } as React.CSSProperties}>
						<div className="flex items-center checklist__group__top">
							<span className="checklist__group__icon">
								<Icon name={group.icon} size="small" className="background--citron" />
							</span>
							<h3 className="font-heading checklist__group__title">{group.title}</h3>
						</div>
						<ul className="checklist__items">
							{group.items.map((item) => (
								<li key={item.name} className="flex font-heading checklist__item">
									<span className="checklist__item__box">
										<Icon name="check" size="small" className="background--citron" />
									</span>
									<span>
										<strong>{item.name}</strong> {item.detail}
									</span>
								</li>
							))}
						</ul>
					</li>
				))}
			</ul>
			<div className="flex flex-wrap items-center checklist__footer">
				<Button className="button--hollow" onClick={handleCopy}>
					{checklist.copy}
				</Button>
				<p className="font-heading checklist__status" role="status">
					{copyStatus !== 'idle' && checklist[copyStatus]}
				</p>
			</div>
		</section>
	);
};

export default Checklist;
