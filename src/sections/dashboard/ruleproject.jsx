import * as React from 'react';
import { Box, Grid } from '@mui/material';
import Typography from '@mui/material/Typography';
import { CONFIG } from 'src/config-global';
import { Helmet } from 'react-helmet-async';
import { useTheme } from '@mui/material/styles';
import { varAlpha } from 'src/theme/styles';
import { DashboardContent } from 'src/layouts/dashboard';
import { RuleProjectList } from './rule/ruleprojList';
import { RuleProjectDesc } from './rule/ruleProjDesc';
import { RuleProjectVersion } from './rule/ruleProjVer';

// ----------------------------------------------------------------------
const metadata = { title: `Banking | Dashboard - ${CONFIG.appName}` };

export function RuleProject({ title = 'Blank' }) {
  const [selection, setSelection] = React.useState(null); // 선택된 프로젝트 -> null로 대체

  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <DashboardContent maxWidth="xl">
        <Typography variant="h4" sx={{ mb: 4 }}>
          {' '}
          {title}{' '}
        </Typography>

        <Grid container spacing={3}>
          <Grid
            item
            xs={12}
            md={6}
            lg={5}
            sx={{
              gap: 2,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* <Grid>룰 프로젝트 목록</Grid> */}
            {/* <RuleProjectList value={selection} onChange={setSelection} /> */}
            <RuleProjectList selection={selection} setSelection={setSelection} />
            {/* <Grid>룰 프로젝트 버전 상세정보</Grid> */}

            {/* <RuleProjectDesc selection={selection} /> */}

            <RuleProjectDesc selection={selection} />
          </Grid>

          <Grid
            item
            xs={12}
            md={7}
            lg={7}
            sx={{
              gap: 2,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* <RuleProjectVersion selection={selection} /> */}
            <RuleProjectVersion />
          </Grid>
        </Grid>
      </DashboardContent>
    </>
  );
}
