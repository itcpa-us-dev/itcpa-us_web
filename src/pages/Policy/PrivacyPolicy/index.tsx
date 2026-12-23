import { useAppSelector } from '../../../store';
import { pageData } from '../../../data';
import '../../Home/Home.scss';
import './../Policy.scss';
import PolicyHeader from '../PolicyHeader';
import PolicyFooter from '../PolicyFooter';
import PolicyContent from '../PolicyContent';

const PrivacyPolicy = () => {
	const { language, theme } = useAppSelector((state) => state.theme);
	const policyData =
		language === 'vn' ? pageData.vn.privacyPolicy : pageData.en.privacyPolicy;
	return (
		<main className="relative policy" data-theme={theme}>
			<PolicyHeader policyData={policyData} />
			<PolicyContent language={language} policyData={policyData} />
			<PolicyFooter />
		</main>
	);
};

export default PrivacyPolicy;
