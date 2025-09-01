import { Helmet } from 'react-helmet-async';

import { CONFIG } from 'src/config-global';

import { BlankView } from 'src/sections/blank/view';
import { RuleProject } from 'src/sections/dashboard/ruleproject';

const metadata = { title: `Page seven | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return (
    <>
      <Helmet>
        <title>{metadata.title}</title>
      </Helmet>

      <RuleProject title="룰프로젝트정보" />
    </>
  );
}
