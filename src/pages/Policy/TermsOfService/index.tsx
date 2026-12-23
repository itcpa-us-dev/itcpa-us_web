import { useAppSelector } from '../../../store';
import { pageData } from '../../../data';
import '../../Home/Home.scss';
import PolicyHeader from '../PolicyHeader';
import PolicyFooter from '../PolicyFooter';
import PolicyContent from '../PolicyContent';

const TermsOfService = () => {
	const { language, theme } = useAppSelector((state) => state.theme);
	const termsAndConditions =
		language === 'vn'
			? pageData.vn.termAndConditions
			: pageData.en.termsAndConditions;
	return (
		<main className="relative policy" data-theme={theme}>
			<PolicyHeader policyData={termsAndConditions} />
			<PolicyContent language={language} policyData={termsAndConditions} />
			<PolicyFooter />
		</main>
	);
};

export default TermsOfService;
