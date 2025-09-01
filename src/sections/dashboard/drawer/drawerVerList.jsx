import * as React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import { Button, Typography, Grid, TextField, Select, MenuItem, Switch } from '@mui/material';

export function RuleVerDrawer({ selectedrows, setSelectedRows }) {
  return (
    <>
      <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
        룰프로젝트 버전 로그 상세
      </Typography>

      <Grid
        sx={{
          gap: 3,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <Typography sx={{ width: 150, flexShrink: 0 }}>사용자</Typography>
          <TextField value={selectedrows?.MDFYR_NO || ''} fullWidth id="fullWidth" />
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <Typography sx={{ width: 150, flexShrink: 0 }}>적용일시</Typography>
          <TextField
            value={selectedrows?.MDFY_DTTM || ''}
            fullWidth
            // label="룰프로젝트명을 입력하세요"  //label=?? 행이 없으면, 텍스트 필드 좌측 상단 효과도 사라짐
            id="fullWidth"
          />
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <Typography sx={{ width: 150, flexShrink: 0 }}>적용상태</Typography>
          <TextField fullWidth value={selectedrows?.APLY_STAT || ''} id="fullWidth" />
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <Typography sx={{ width: 150, flexShrink: 0 }}>상세내용</Typography>
          <TextField
            multiline // \n을 인식하여 자동으로 줄바꿈
            // minRows={5}
            fullWidth
            value={selectedrows?.APLY_DESC || ''}
            id="fullWidth"
          />
        </Box>

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-end', // 👉 우측 정렬
            gap: 2, // 👉 버튼 사이 간격 (theme.spacing * 2 = 16px)
          }}
        >
          <Button variant="contained">룰 프로젝트 생성</Button>
        </Box>
      </Grid>
    </>
  );
}
