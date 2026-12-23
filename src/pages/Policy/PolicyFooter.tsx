import { firmPhone, firmEmail } from '../../data';
import Icon from '../../ui/components/Icon';
import '../Home/Home.scss';
import './Policy.scss';

const PolicyFooter = () => {
	return (
		<section className="flex flex-column gap-10 font-mono items-center justify-center policy__footer">
			<div className="flex items-center policy__footer__contact">
				{[
					{ ...firmPhone, icon: 'phone' },
					{ ...firmEmail, icon: 'email' },
				].map((method) => (
					<a key={method.href} className="flex items-center text--obsidian" href={method.href}>
						<Icon name={method.icon} size="small" />
						{method.display}
					</a>
				))}
			</div>
			<div className="flex text--obsidian policy__footer__copyright">
				{`© ${new Date().getFullYear()} IT CPA & Advisory, PLLC. All rights reserved. Texas CPA Firm License No. C12382.`}
			</div>
		</section>
	);
};

export default PolicyFooter;
