import { useEffect, useRef, useState } from 'react';
import Button from '../../ui/components/Button/Button';
import Icon from '../../ui/components/Icon';

type ContentListItem = {
	href: string;
	label: string;
};

type ContentParagraphSection = {
	id: string;
	title: string;
	subtitle: string;
	contentParagraphs: string[];
	contentItems?: string[];
	additions?: string[];
};

type PolicyData = {
	contentList: ContentListItem[];
	content: ContentParagraphSection[];
};

type PolicyContentProps = {
	language: string;
	policyData: PolicyData;
};

const PolicyContent = ({ language, policyData }: PolicyContentProps) => {
	const navRef = useRef<HTMLDetailsElement>(null);
	const [activeId, setActiveId] = useState(policyData.content[0].id);

	// The section being read is the last one whose top has passed just under the top of the screen
	useEffect(() => {
		const update = () => {
			const ids = policyData.content.map((section) => section.id);
			const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
			const current = atBottom
				? ids[ids.length - 1]
				: ids.findLast((id) => document.getElementById(id)!.getBoundingClientRect().top <= 100);
			setActiveId(current ?? ids[0]);
		};
		update();
		window.addEventListener('scroll', update, { passive: true });
		window.addEventListener('resize', update);
		return () => {
			window.removeEventListener('scroll', update);
			window.removeEventListener('resize', update);
		};
	}, [policyData]);

	// The list can be taller than the screen: scroll it (not the page) to keep the current item in view
	useEffect(() => {
		const nav = navRef.current;
		const link = nav?.querySelector('[aria-current]');
		if (!nav || !link) return;
		const offset = link.getBoundingClientRect().top - nav.getBoundingClientRect().top;
		nav.scrollTo({ top: nav.scrollTop + offset - nav.clientHeight / 2 });
	}, [activeId]);

	return (
		<section className="policy__content">
			{/* Open beside the text on wide screens; a tap-to-open list above it on small ones */}
			<details
				ref={navRef}
				className="font-mono policy__content__navigation"
				open={window.matchMedia('(min-width: 1024px)').matches}>
				<summary className="text--obsidian">{language === 'vn' ? 'Nội dung' : 'Contents'}</summary>
				<nav aria-label={language === 'vn' ? 'Nội dung' : 'Contents'}>
					<ol>
						{policyData.contentList.map((item, index) => (
							<li key={item.href}>
								<a
									className="flex text--muted"
									href={item.href}
									aria-current={item.href === `#${activeId}` ? 'location' : undefined}>
									<span>{(index + 1).toString().padStart(2, '0')}</span>
									<span>{item.label}</span>
								</a>
							</li>
						))}
					</ol>
				</nav>
			</details>
			<div className="flex flex-column policy__content__main">
				{policyData.content.map((section, index) => {
					return (
						<div
							key={`section-${index}`}
							id={section.id}
							className="flex flex-column policy__content__main__item">
							<h2 className="flex font-heading text--obsidian policy__content__main__item__title">
								<span className="font-mono text--muted">
									{(index + 1).toString().padStart(2, '0')}
								</span>
								<span>{section.title}</span>
							</h2>
							<p className="font-mono policy__content__main__item__subtitle">
								{section.subtitle}
							</p>
							{section.contentParagraphs.map((paragraph, pIndex) => {
								return (
									<p
										key={`section-${index}-paragraph-${pIndex}`}
										className="flex flex-column font-heading policy__content__main__item__paragraph">
										{paragraph}
									</p>
								);
							})}
							{section.contentItems && (
								<ul className="flex flex-column policy__content__main__item__list">
									{section.contentItems.map((item, liIndex) => {
										return (
											<li
												key={`section-${index}-list-${liIndex}`}
												className="flex font-heading policy__content__main__item__list__item">
												<span>{liIndex + 1}</span>
												<p>{item}</p>
											</li>
										);
									})}
								</ul>
							)}
							<div className="policy__content__main__item__additions">
								{section.additions &&
									section.additions.map((addition, aIndex) => {
										return (
											<span
												key={`section-${index}-addition-${aIndex}`}
												className="font-heading policy__content__main__item__additions__item">
												<p>{addition}</p>
											</span>
										);
									})}
							</div>
						</div>
					);
				})}
				<Button
					className="button--icon-right button--hollow policy__back-to-top"
					onClick={() => window.scrollTo({ top: 0 })}>
					{language === 'vn' ? 'Lên đầu trang' : 'Back to top'}
					<Icon name="caret-up" size="small" />
				</Button>
			</div>
		</section>
	);
};

export default PolicyContent;
