import './Policy.scss';
import Icon from '../../ui/components/Icon';
import LanguageSwitch from '../../ui/components/LanguageSwitch';
import { useAppSelector } from '../../store';

type PolicyHeaderProps = {
	policyData: {
		generalCompanyName: string;
		generalTitle: string;
		generalEffectiveDate: string;
	};
};

const PolicyHeader = ({ policyData }: PolicyHeaderProps) => {
	const language = useAppSelector((state) => state.theme.language);
	return (
		<section className="policy__hero">
			<div className="flex items-center justify-between policy__hero__top">
				<a className="flex items-center font-mono text--obsidian policy__back-to-home" href="/">
					<Icon name="arrow-small-left" size="small" />
					{language === 'vn' ? 'Quay lại trang chủ' : 'Back to Home'}
				</a>
				<LanguageSwitch />
			</div>
			<p className="font-mono text--obsidian">{policyData.generalCompanyName}</p>
			<h1 className="font-heading text--obsidian">{policyData.generalTitle}</h1>
			<p className="font-mono text--muted">{policyData.generalEffectiveDate}</p>
		</section>
	);
};

export default PolicyHeader;
