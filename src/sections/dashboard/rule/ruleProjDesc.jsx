import { Select, MenuItem, Grid, Card, Box, Typography } from '@mui/material';
import * as React from 'react';

export function RuleProjectDesc({ selection }) {
  console.log(selection);
  return (
    <Card>
      <Box
        sx={{
          bgcolor: '#5b9bd5',
          color: 'white',
          px: 2,
          py: 1.5,
        }}
      >
        <Typography>룰 프로젝트 버전 상세정보</Typography>
      </Box>

      <Box sx={{ p: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={3}>
            <Typography fontWeight="bold">룰프로젝트명</Typography>
          </Grid>
          <Grid item xs={12} md={9}>
            <Typography>
              {selection?.project && selection?.version
                ? selection.project.projectNm
                : '프로젝트를 선택해 주세요'}
            </Typography>
          </Grid>
          <Grid item xs={12} md={3}>
            <Typography fontWeight="bold">룰프로젝트 ID</Typography>
          </Grid>
          <Grid item xs={12} md={9}>
            <Typography>
              {selection?.project && selection?.version ? selection.project.projectId : '-'}
            </Typography>
          </Grid>
          <Grid item xs={12} md={3}>
            <Typography fontWeight="bold">룰프로젝트 실행유형</Typography>
          </Grid>

          <Grid item xs={12} md={9}>
            <Typography>
              {selection?.project && selection?.version ? selection.project.runType : '-'}
            </Typography>
          </Grid>

          <Grid item xs={12} md={3}>
            <Typography fontWeight="bold">룰프로젝트 상세설명</Typography>
          </Grid>

          <Grid item xs={12} md={9}>
            <Typography>
              {selection?.project && selection?.version ? selection.project.projectDesc : '-'}
            </Typography>
          </Grid>

          <Grid item xs={12} md={9} />
        </Grid>
      </Box>
    </Card>
  );
}
