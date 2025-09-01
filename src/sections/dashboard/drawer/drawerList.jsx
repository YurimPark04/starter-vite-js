import * as React from 'react';
import {
  Card,
  Select,
  Box,
  Grid,
  Typography,
  MenuItem,
  Divider,
  Button,
  styled,
  Drawer,
  TextField,
  Switch,
} from '@mui/material';

const label = { inputProps: { 'aria-label': 'Switch demo' } };

export function RuleDrawer() {
  const [openAlert, setOpenAlert] = React.useState(false);

  return (
    <>
      <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
        새 프로젝트 생성
      </Typography>

      <Grid
        sx={{
          gap: 3,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <Typography sx={{ width: 150, flexShrink: 0 }}>룰프로젝트 ID</Typography>
          <TextField fullWidth label="룰프로젝트ID를 입력하세요" id="fullWidth" />
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <Typography sx={{ width: 150, flexShrink: 0 }}>룰프로젝트명</Typography>
          <TextField fullWidth label="룰프로젝트명을 입력하세요" id="fullWidth" />
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <Typography sx={{ width: 150, flexShrink: 0 }}>룰프로젝트 상세설명</Typography>
          <TextField fullWidth label="상세설명을 입력하세요" id="fullWidth" />
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <Typography sx={{ width: 150, flexShrink: 0 }}>실행유형</Typography>

          <Select
            sx={{ width: 100 }}
            // value={age} useState를 안썼으므로 주석
            label="Age"
            // onChange={handleChange}
          >
            <MenuItem value="">
              <em>None</em>
            </MenuItem>
            <MenuItem value={10}>온라인</MenuItem>
            <MenuItem value={20}>배치</MenuItem>
          </Select>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <Typography sx={{ width: 150, flexShrink: 0 }}>룰프로젝트 사용여부</Typography>
          <Switch {...label} defaultChecked />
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
