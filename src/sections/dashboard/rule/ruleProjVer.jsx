import { Select, MenuItem, Grid, Card, Box, Typography, Drawer } from '@mui/material';
import * as React from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { RuleVerDrawer } from '../drawer/drawerVerList';

const columns = [
  // { field: 'APLY_ID', headerName: 'ID', width: 90 },
  {
    field: 'MDFY_DTTM',
    headerName: '로그일시',
    width: 150,
  },
  {
    field: 'PROJECT_VER_DESC',
    headerName: '변경정보',
    width: 150,
  },
  {
    field: 'APLY_STAT',
    headerName: '적용상태',
    width: 110,
  },
  {
    field: 'APLY_DESC',
    headerName: '적용정보',
    width: 160,
  },
  {
    field: 'PROJECT_VER_NM',
    headerName: '버전명',
    width: 160,
  },
  {
    field: 'MDFYR_NO',
    headerName: '수정자',
    width: 60,
  },
];

const rows = [
  {
    APLY_DESC:
      "[적용코드] RULE_PROJECT_ENVIRONMENT_LOCAL\n룰프로젝트 환경정보 로컬 적용\n-------------------------------------------------------------------\n [적용코드] RULE_PROJECT_VERSION_ITEM_POOL\n룰프로젝트 풀 및 버전항목 로컬적용 [RC_EDUCATION.v0001] \n-------------------------------------------------------------------\n [적용코드] RULE_PROJECT_VERSION_LOCAL\n[대상서버] : LOCAL_RMS\n[대상IP주소] : 0:0:0:0:0:0:0:1\n[상세설명] : \n-------------------------------------------------------------------\n룰 프로젝트 컴파일 테스트 실패:RC_EDUCATION.rb(139) Warning: Rule has been renamed 'R_' because of a name conflict with other auto-generated rule names.\nRC_EDUCATION.rb(148) Warning: Rule has been renamed 'R_' because of a name conflict with other auto-generated rule names.\nRC_EDUCATION.rb(157) Warning: Rule has been renamed 'R_' because of a name conflict with other auto-generated rule names.\nRC_EDUCATION.rb(340) Warning: Superfluous cast.\nRC_EDUCATION.rb(341) Warning: Superfluous cast.\nRC_EDUCATION.rb(342) Warning: Superfluous cast.\nRC_EDUCATION.rb(437) Warning: Superfluous cast.\nRC_EDUCATION.rb(735) Warning: Superfluous cast.\nRC_EDUCATION.rb(123) Error: 'GV_' is not defined in the current scope.\nRC_EDUCATION.rb(132) Error: 'GV_' is not defined in the current scope.\nRC_EDUCATION.rb(141) Error: 'GV_' is not defined in the current scope.\nRC_EDUCATION.rb(150) Error: 'GV_' is not defined in the current scope.\nRC_EDUCATION.rb(159) Error: 'GV_' is not defined in...",
    APLY_ID: '20250820113002',
    APLY_ITEM_CD: 'RULE_PROJECT_VERSION_LOCAL',
    APLY_STAT: '에러',
    CRTR_NO: 'admin',
    CRT_DTTM: '2025-08-19 10:46:39',
    MDFYR_NO: 'admin',
    MDFY_DTTM: '2025-08-20 11:30:02',
    ORG_PROJECT_VER: null,
    PROJECT_ID: 'RC_EDUCATION',
    PROJECT_VER: 'v0001',
    PROJECT_VER_DESC: '룰프로젝트 버전 적용',
    PROJECT_VER_MDFY_SEQ: '12',
    PROJECT_VER_NM: '교육용 프로젝트 최초 버젼',
  },
  {
    APLY_DESC:
      '[적용코드] RULE_PROJECT_ENVIRONMENT_LOCAL\n룰프로젝트 환경정보 로컬 적용\n-------------------------------------------------------------------\n [적용코드] RULE_PROJECT_VERSION_ITEM_POOL\n룰프로젝트 풀 및 버전항목 로컬적용 [RC_EDUCATION.v0001] \n-------------------------------------------------------------------\n [적용코드] RULE_PROJECT_VERSION_LOCAL\n[대상서버] : LOCAL_RMS\n[대상IP주소] : 0:0:0:0:0:0:0:1\n[상세설명] : \n-------------------------------------------------------------------\n',
    APLY_ID: '20250819155933',
    APLY_ITEM_CD: 'RULE_PROJECT_VERSION_LOCAL',
    APLY_STAT: '룰적용완료',
    CRTR_NO: 'admin',
    CRT_DTTM: '2025-08-19 10:46:39',
    MDFYR_NO: 'admin',
    MDFY_DTTM: '2025-08-19 15:59:33',
    ORG_PROJECT_VER: null,
    PROJECT_ID: 'RC_EDUCATION',
    PROJECT_VER: 'v0001',
    PROJECT_VER_DESC: '룰프로젝트 버전 적용',
    PROJECT_VER_MDFY_SEQ: '11',
    PROJECT_VER_NM: '교육용 프로젝트 최초 버젼',
  },
  {
    APLY_DESC:
      "[적용코드] RULE_PROJECT_ENVIRONMENT_LOCAL\n룰프로젝트 환경정보 로컬 적용\n-------------------------------------------------------------------\n [적용코드] RULE_PROJECT_VERSION_ITEM_POOL\n룰프로젝트 풀 및 버전항목 로컬적용 [RC_EDUCATION.v0001] \n-------------------------------------------------------------------\n [적용코드] RULE_PROJECT_VERSION_LOCAL\n[대상서버] : LOCAL_RMS\n[대상IP주소] : 0:0:0:0:0:0:0:1\n[상세설명] : \n-------------------------------------------------------------------\n룰 프로젝트 컴파일 테스트 실패:RC_EDUCATION.rb(236) Error: '신용점' is not a property of '기본출력정보'.\nRC_EDUCATION.rb(286) Warning: Superfluous cast.\nRC_EDUCATION.rb(287) Warning: Superfluous cast.\nRC_EDUCATION.rb(288) Warning: Superfluous cast.\nRC_EDUCATION.rb(383) Warning: Superfluous cast.\nRC_EDUCATION.rb(681) Warning: Superfluous cast.\n",
    APLY_ID: '20250819155910',
    APLY_ITEM_CD: 'RULE_PROJECT_VERSION_LOCAL',
    APLY_STAT: '에러',
    CRTR_NO: 'admin',
    CRT_DTTM: '2025-08-19 10:46:39',
    MDFYR_NO: 'admin',
    MDFY_DTTM: '2025-08-19 15:59:10',
    ORG_PROJECT_VER: null,
    PROJECT_ID: 'RC_EDUCATION',
    PROJECT_VER: 'v0001',
    PROJECT_VER_DESC: '룰프로젝트 버전 적용',
    PROJECT_VER_MDFY_SEQ: '10',
    PROJECT_VER_NM: '교육용 프로젝트 최초 버젼',
  },
  {
    APLY_DESC:
      "[적용코드] RULE_PROJECT_ENVIRONMENT_LOCAL\n룰프로젝트 환경정보 로컬 적용\n-------------------------------------------------------------------\n [적용코드] RULE_PROJECT_VERSION_ITEM_POOL\n룰프로젝트 풀 및 버전항목 로컬적용 [RC_EDUCATION.v0001] \n-------------------------------------------------------------------\n [적용코드] RULE_PROJECT_VERSION_LOCAL\n[대상서버] : LOCAL_RMS\n[대상IP주소] : 0:0:0:0:0:0:0:1\n[상세설명] : \n-------------------------------------------------------------------\n룰 프로젝트 컴파일 테스트 실패:RC_EDUCATION.rb(236) Error: '신용점' is not a property of '기본출력정보'.\nRC_EDUCATION.rb(286) Warning: Superfluous cast.\nRC_EDUCATION.rb(287) Warning: Superfluous cast.\nRC_EDUCATION.rb(288) Warning: Superfluous cast.\nRC_EDUCATION.rb(383) Warning: Superfluous cast.\nRC_EDUCATION.rb(681) Warning: Superfluous cast.\n",
    APLY_ID: '20250819155846',
    APLY_ITEM_CD: 'RULE_PROJECT_VERSION_LOCAL',
    APLY_STAT: '에러',
    CRTR_NO: 'admin',
    CRT_DTTM: '2025-08-19 10:46:39',
    MDFYR_NO: 'admin',
    MDFY_DTTM: '2025-08-19 15:58:46',
    ORG_PROJECT_VER: null,
    PROJECT_ID: 'RC_EDUCATION',
    PROJECT_VER: 'v0001',
    PROJECT_VER_DESC: '룰프로젝트 버전 적용',
    PROJECT_VER_MDFY_SEQ: '9',
    PROJECT_VER_NM: '교육용 프로젝트 최초 버젼',
  },
  {
    APLY_DESC:
      "[적용코드] RULE_PROJECT_ENVIRONMENT_LOCAL\n룰프로젝트 환경정보 로컬 적용\n-------------------------------------------------------------------\n [적용코드] RULE_PROJECT_VERSION_ITEM_POOL\n룰프로젝트 풀 및 버전항목 로컬적용 [RC_EDUCATION.v0001] \n-------------------------------------------------------------------\n [적용코드] RULE_PROJECT_VERSION_LOCAL\n[대상서버] : LOCAL_RMS\n[대상IP주소] : 0:0:0:0:0:0:0:1\n[상세설명] : \n-------------------------------------------------------------------\n룰 프로젝트 컴파일 테스트 실패:RC_EDUCATION.rb(236) Error: '신용점' is not a property of '기본출력정보'.\nRC_EDUCATION.rb(286) Warning: Superfluous cast.\nRC_EDUCATION.rb(287) Warning: Superfluous cast.\nRC_EDUCATION.rb(288) Warning: Superfluous cast.\nRC_EDUCATION.rb(383) Warning: Superfluous cast.\nRC_EDUCATION.rb(681) Warning: Superfluous cast.\n",
    APLY_ID: '20250819155825',
    APLY_ITEM_CD: 'RULE_PROJECT_VERSION_LOCAL',
    APLY_STAT: '에러',
    CRTR_NO: 'admin',
    CRT_DTTM: '2025-08-19 10:46:39',
    MDFYR_NO: 'admin',
    MDFY_DTTM: '2025-08-19 15:58:25',
    ORG_PROJECT_VER: null,
    PROJECT_ID: 'RC_EDUCATION',
    PROJECT_VER: 'v0001',
    PROJECT_VER_DESC: '룰프로젝트 버전 적용',
    PROJECT_VER_MDFY_SEQ: '8',
    PROJECT_VER_NM: '교육용 프로젝트 최초 버젼',
  },
  {
    APLY_DESC:
      "[적용코드] RULE_PROJECT_ENVIRONMENT_LOCAL\n룰프로젝트 환경정보 로컬 적용\n-------------------------------------------------------------------\n [적용코드] RULE_PROJECT_VERSION_ITEM_POOL\n룰프로젝트 풀 및 버전항목 로컬적용 [RC_EDUCATION.v0001] \n-------------------------------------------------------------------\n [적용코드] RULE_PROJECT_VERSION_LOCAL\n[대상서버] : LOCAL_RMS\n[대상IP주소] : 0:0:0:0:0:0:0:1\n[상세설명] : \n-------------------------------------------------------------------\n룰 프로젝트 컴파일 테스트 실패:RC_EDUCATION.rb(236) Error: 'GV__기본출력정보' is not defined in the current scope.\nRC_EDUCATION.rb(286) Warning: Superfluous cast.\nRC_EDUCATION.rb(287) Warning: Superfluous cast.\nRC_EDUCATION.rb(288) Warning: Superfluous cast.\nRC_EDUCATION.rb(383) Warning: Superfluous cast.\nRC_EDUCATION.rb(681) Warning: Superfluous cast.\n",
    APLY_ID: '20250819155700',
    APLY_ITEM_CD: 'RULE_PROJECT_VERSION_LOCAL',
    APLY_STAT: '에러',
    CRTR_NO: 'admin',
    CRT_DTTM: '2025-08-19 10:46:39',
    MDFYR_NO: 'admin',
    MDFY_DTTM: '2025-08-19 15:57:00',
    ORG_PROJECT_VER: null,
    PROJECT_ID: 'RC_EDUCATION',
    PROJECT_VER: 'v0001',
    PROJECT_VER_DESC: '룰프로젝트 버전 적용',
    PROJECT_VER_MDFY_SEQ: '7',
    PROJECT_VER_NM: '교육용 프로젝트 최초 버젼',
  },
  {
    APLY_DESC:
      '[적용코드] RULE_PROJECT_ENVIRONMENT_LOCAL\n룰프로젝트 환경정보 로컬 적용\n-------------------------------------------------------------------\n [적용코드] RULE_PROJECT_VERSION_ITEM_POOL\n룰프로젝트 풀 및 버전항목 로컬적용 [RC_EDUCATION.v0001] \n-------------------------------------------------------------------\n [적용코드] RULE_PROJECT_VERSION_LOCAL\n[대상서버] : LOCAL_RMS\n[대상IP주소] : 0:0:0:0:0:0:0:1\n[상세설명] : \n-------------------------------------------------------------------\n',
    APLY_ID: '20250819133024',
    APLY_ITEM_CD: 'RULE_PROJECT_VERSION_LOCAL',
    APLY_STAT: '룰적용완료',
    CRTR_NO: 'admin',
    CRT_DTTM: '2025-08-19 10:46:39',
    MDFYR_NO: 'admin',
    MDFY_DTTM: '2025-08-19 13:30:24',
    ORG_PROJECT_VER: null,
    PROJECT_ID: 'RC_EDUCATION',
    PROJECT_VER: 'v0001',
    PROJECT_VER_DESC: '룰프로젝트 버전 적용',
    PROJECT_VER_MDFY_SEQ: '6',
    PROJECT_VER_NM: '교육용 프로젝트 최초 버젼',
  },
  {
    APLY_DESC:
      "[적용코드] RULE_PROJECT_ENVIRONMENT_LOCAL\n룰프로젝트 환경정보 로컬 적용\n-------------------------------------------------------------------\n [적용코드] RULE_PROJECT_VERSION_ITEM_POOL\n룰프로젝트 풀 및 버전항목 로컬적용 [RC_EDUCATION.v0001] \n-------------------------------------------------------------------\n [적용코드] RULE_PROJECT_VERSION_LOCAL\n[대상서버] : LOCAL_RMS\n[대상IP주소] : 0:0:0:0:0:0:0:1\n[상세설명] : \n-------------------------------------------------------------------\n룰 프로젝트 컴파일 테스트 실패:RC_EDUCATION.rb(143) Error: 'GV_결과정보' is not defined in the current scope.\nRC_EDUCATION.rb(194) Warning: Superfluous cast.\nRC_EDUCATION.rb(195) Warning: Superfluous cast.\nRC_EDUCATION.rb(196) Warning: Superfluous cast.\nRC_EDUCATION.rb(291) Warning: Superfluous cast.\nRC_EDUCATION.rb(305) Error: 'ExcelFunction' is not defined in the current scope.\nRC_EDUCATION.rb(651) Warning: Superfluous cast.\n",
    APLY_ID: '20250819111634',
    APLY_ITEM_CD: 'RULE_PROJECT_VERSION_LOCAL',
    APLY_STAT: '에러',
    CRTR_NO: 'admin',
    CRT_DTTM: '2025-08-19 10:46:39',
    MDFYR_NO: 'admin',
    MDFY_DTTM: '2025-08-19 11:16:34',
    ORG_PROJECT_VER: null,
    PROJECT_ID: 'RC_EDUCATION',
    PROJECT_VER: 'v0001',
    PROJECT_VER_DESC: '룰프로젝트 버전 적용',
    PROJECT_VER_MDFY_SEQ: '5',
    PROJECT_VER_NM: '교육용 프로젝트 최초 버젼',
  },
  {
    APLY_DESC:
      "[적용코드] RULE_PROJECT_ENVIRONMENT_LOCAL\n룰프로젝트 환경정보 로컬 적용\n-------------------------------------------------------------------\n [적용코드] RULE_PROJECT_VERSION_ITEM_POOL\n룰프로젝트 풀 및 버전항목 로컬적용 [RC_EDUCATION.v0001] \n-------------------------------------------------------------------\n [적용코드] RULE_PROJECT_VERSION_LOCAL\n[대상서버] : LOCAL_RMS\n[대상IP주소] : 0:0:0:0:0:0:0:1\n[상세설명] : \n-------------------------------------------------------------------\n룰 프로젝트 컴파일 테스트 실패:RC_EDUCATION.rb(143) Error: 'GV_결과정보' is not defined in the current scope.\nRC_EDUCATION.rb(194) Warning: Superfluous cast.\nRC_EDUCATION.rb(195) Warning: Superfluous cast.\nRC_EDUCATION.rb(196) Warning: Superfluous cast.\nRC_EDUCATION.rb(291) Warning: Superfluous cast.\nRC_EDUCATION.rb(305) Error: 'ExcelFunction' is not defined in the current scope.\nRC_EDUCATION.rb(651) Warning: Superfluous cast.\n",
    APLY_ID: '20250819111422',
    APLY_ITEM_CD: 'RULE_PROJECT_VERSION_LOCAL',
    APLY_STAT: '에러',
    CRTR_NO: 'admin',
    CRT_DTTM: '2025-08-19 10:46:39',
    MDFYR_NO: 'admin',
    MDFY_DTTM: '2025-08-19 11:14:22',
    ORG_PROJECT_VER: null,
    PROJECT_ID: 'RC_EDUCATION',
    PROJECT_VER: 'v0001',
    PROJECT_VER_DESC: '룰프로젝트 버전 적용',
    PROJECT_VER_MDFY_SEQ: '4',
    PROJECT_VER_NM: '교육용 프로젝트 최초 버젼',
  },
  {
    APLY_DESC:
      '[적용코드] RULE_PROJECT_VERSION_ITEM_LOCAL\nRC_EDUCATION:v0001\n-------------------------------------------------------------------\n',
    APLY_ID: '20250819111333',
    APLY_ITEM_CD: 'RULE_PROJECT_VERSION_ITEM_LOCAL',
    APLY_STAT: '룰적용완료',
    CRTR_NO: 'admin',
    CRT_DTTM: '2025-08-19 10:46:39',
    MDFYR_NO: 'admin',
    MDFY_DTTM: '2025-08-19 11:13:33',
    ORG_PROJECT_VER: null,
    PROJECT_ID: 'RC_EDUCATION',
    PROJECT_VER: 'v0001',
    PROJECT_VER_DESC: '룰프로젝트 버전 항목 적용',
    PROJECT_VER_MDFY_SEQ: '3',
    PROJECT_VER_NM: '교육용 프로젝트 최초 버젼',
  },
  {
    APLY_DESC:
      "[적용코드] RULE_PROJECT_ENVIRONMENT_LOCAL\n룰프로젝트 환경정보 로컬 적용\n-------------------------------------------------------------------\n [적용코드] RULE_PROJECT_VERSION_ITEM_POOL\n룰프로젝트 풀 및 버전항목 로컬적용 [RC_EDUCATION.v0001] \n-------------------------------------------------------------------\n [적용코드] RULE_PROJECT_VERSION_LOCAL\n[대상서버] : LOCAL_RMS\n[대상IP주소] : 0:0:0:0:0:0:0:1\n[상세설명] : \n-------------------------------------------------------------------\n룰 프로젝트 컴파일 테스트 실패:RC_EDUCATION.rb(95) Error: 'GV_결과정보' is not defined in the current scope.\nRC_EDUCATION.rb(146) Warning: Superfluous cast.\nRC_EDUCATION.rb(147) Warning: Superfluous cast.\nRC_EDUCATION.rb(148) Warning: Superfluous cast.\nRC_EDUCATION.rb(243) Warning: Superfluous cast.\nRC_EDUCATION.rb(257) Error: 'ExcelFunction' is not defined in the current scope.\nRC_EDUCATION.rb(603) Warning: Superfluous cast.\n",
    APLY_ID: '20250819104719',
    APLY_ITEM_CD: 'RULE_PROJECT_VERSION_LOCAL',
    APLY_STAT: '에러',
    CRTR_NO: 'admin',
    CRT_DTTM: '2025-08-19 10:46:39',
    MDFYR_NO: 'admin',
    MDFY_DTTM: '2025-08-19 10:47:19',
    ORG_PROJECT_VER: null,
    PROJECT_ID: 'RC_EDUCATION',
    PROJECT_VER: 'v0001',
    PROJECT_VER_DESC: '룰프로젝트 버전 적용',
    PROJECT_VER_MDFY_SEQ: '2',
    PROJECT_VER_NM: '교육용 프로젝트 최초 버젼',
  },
  {
    APLY_DESC: null,
    APLY_ID: null,
    APLY_ITEM_CD: null,
    APLY_STAT: null,
    CRTR_NO: 'admin',
    CRT_DTTM: '2025-08-19 10:46:39',
    MDFYR_NO: 'admin',
    MDFY_DTTM: '2025-08-19 10:46:39',
    ORG_PROJECT_VER: null,
    PROJECT_ID: 'RC_EDUCATION',
    PROJECT_VER: 'v0001',
    PROJECT_VER_DESC: '최초 생성',
    PROJECT_VER_MDFY_SEQ: '1',
    PROJECT_VER_NM: '교육용 프로젝트 최초 버젼',
  },
];
export function RuleProjectVersion() {
  const [selectedrows, setSelectedRows] = React.useState(null);
  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  const DrawerList = (
    <Box sx={{ width: 800, padding: 4 }} role="presentation" onClick={(e) => e.stopPropagation()}>
      <RuleVerDrawer selectedrows={selectedrows} setSelectedRows={setSelectedRows} />
    </Box>
  );

  const handleRowDoubleClick = (params) => {
    console.log(params);
    setSelectedRows(params.row);
    setOpen(true);
  };

  // const handleClose = () => toggleDrawer(false);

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
        <Typography>룰프로젝트 버전 로그 목록 </Typography>
      </Box>

      <Drawer open={open} onClose={toggleDrawer(false)}>
        {DrawerList}
      </Drawer>

      <Box sx={{ height: 500, width: '100%' }}>
        <DataGrid
          rows={rows}
          columns={columns}
          getRowId={(row) =>
            row.APLY_ID ??
            `${row.PROJECT_ID ?? 'NA'}:${row.PROJECT_VER ?? 'NA'}:${row.PROJECT_VER_MDFY_SEQ ?? 'NA'}:${row.MDFY_DTTM ?? 'NA'}`
          }
          initialState={{
            pagination: {
              paginationModel: {
                pageSize: 5,
              },
            },
          }}
          pageSizeOption={[5]}
          checkboxSelection
          disableRowSelectionOnClick
          onRowDoubleClick={handleRowDoubleClick}

          // params.rows 로 행에 접근 더블 클릭 이벤트 넘겨주기 -> useState
        />
      </Box>
    </Card>
  );
}
