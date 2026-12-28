import { pageData } from '../../data';
import { useAppSelector } from '../../store';
import Icon from '../../ui/components/Icon';
import { nextDeadline } from '../../utils/Deadline';
import { useReveal } from '../../utils/Reveal';

/** The tax year as a timeline: filing dates and estimated payments, with a live countdown to whichever is next. */
const Deadlines = () => {
	const { ref, inView } = useReveal();
	const language = useAppSelector((state) => state.theme.language);
	const deadlines = (language === 'vn' ? pageData.vn : pageData.en).deadlines;
	const next = nextDeadline(deadlines.items);
	// "in 18 days", "tomorrow", "today", worded by the browser in the page's language
	const countdown = new Intl.RelativeTimeFormat(language === 'vn' ? 'vi' : 'en', {
		numeric: 'auto',
	}).format(next.days, 'day');

	return (
		<section
			id="deadlines"
			className={`deadlines ${inView ? 'is-shown' : ''}`}
			ref={ref}
			aria-labelledby="deadlines-title">
			<div className="deadlines__intro">
				<p className="eyebrow reveal">{deadlines.label}</p>
				<h2 id="deadlines-title" className="section-title deadlines__title">
					<span className="reveal" style={{ '--d': '80ms' } as React.CSSProperties}>
						{deadlines.title1}
					</span>
					<span
						className="section-title__accent reveal"
						style={{ '--d': '160ms' } as React.CSSProperties}>
						{deadlines.title2}
					</span>
				</h2>
				<p
					className="font-heading deadlines__description reveal"
					style={{ '--d': '240ms' } as React.CSSProperties}>
					{deadlines.description}
				</p>
				<p
					className="flex items-center font-mono deadlines__countdown reveal"
					style={{ '--d': '300ms' } as React.CSSProperties}>
					<Icon name="clock" size="small" className="background--citron" />
					<span>
						{deadlines.countdownPrefix} {next.item.date}, {countdown}
					</span>
				</p>
				<p className="font-heading deadlines__note">{deadlines.note}</p>
			</div>
			<ol className="deadlines__timeline">
				{deadlines.items.map((item, index) => (
					<li
						key={item.id}
						className={`deadlines__date reveal ${item === next.item ? 'deadlines__date--next' : ''}`}
						style={{ '--d': `${200 + index * 60}ms` } as React.CSSProperties}>
						<p className="font-mono deadlines__date__day">{item.date}</p>
						<div className="deadlines__date__entries">
							{item.entries.map((entry) => (
								<div key={entry.title}>
									<p
										className={`font-mono uppercase deadlines__date__tag ${entry.estimated ? 'deadlines__date__tag--estimated' : ''}`}>
										{entry.tag}
									</p>
									<h3 className="font-heading deadlines__date__title">{entry.title}</h3>
									<p className="font-heading deadlines__date__text">{entry.text}</p>
								</div>
							))}
						</div>
					</li>
				))}
			</ol>
		</section>
	);
};

export default Deadlines;
