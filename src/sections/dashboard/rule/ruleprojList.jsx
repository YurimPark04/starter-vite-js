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

import { RuleDrawer } from '../drawer/drawerList';

//-----------------------------
export function RuleProjectList({ selection, setSelection }) {
  const [project, setProject] = React.useState([]); // 리스트 초기화 map 에러
  const [version, setVersion] = React.useState([]);
  // const [selection, setSelection] = React.useState(null); // 선택된 프로젝트 부모클래스에서 관리해야 한다.
  // const [selectedProjectId, setSelectedProjectId] = React.useState('');
  // const [filteredVersions, setFilteredVersions] = React.useState([]);
  // const [selectedVersion, setSelectedVersion] = React.useState('');

  // useEffect 초기 렌더링 api요청
  React.useEffect(() => {
    // api 로직
    const result = {
      project: [
        {
          projectId: 'RP_DEMO_CSS_BATCH_TEST',
          projectNm: '데모CSS배치테스트',
          hlpClsNm: 'com.theke.dicube.server.rule.helper.DiCubeRuleProjectHelperImplDefault',
          projectDesc: '데모CSS배치테스트',
          projectUseYn: 'Y',
          projectVerYn: null,
          projectBizCd: 'CM',
          inDataType: null,
          runType: 'BATCH',
          crtrNo: 'admin',
          crtDttm: '20250728131323',
          mdfyrNo: 'admin',
          mdfyDttm: '20250729154831',
          userNo: null,
          admin: false,
        },
        {
          projectId: 'RP_DEMO_CSS_STEP1',
          projectNm: '룰프로젝트 데모 플로우1',
          hlpClsNm: 'com.theke.dicube.server.rule.helper.DiCubeRuleProjectHelperImplDefault',
          projectDesc: '룰프로젝트 데모 플로우1',
          projectUseYn: 'Y',
          projectVerYn: null,
          projectBizCd: 'CM',
          inDataType: null,
          runType: 'ONLINE',
          crtrNo: 'admin',
          crtDttm: '20250417154815',
          mdfyrNo: 'user_6',
          mdfyDttm: '20250425094656',
          userNo: null,
          admin: false,
        },
        {
          projectId: 'RP_DEMO_CSS_FLOW2',
          projectNm: '룰프로젝트 데모 플로우2',
          hlpClsNm: 'com.theke.dicube.server.rule.helper.DiCubeRuleProjectHelperImplDefault',
          projectDesc: '룰프로젝트 데모 플로우2',
          projectUseYn: 'Y',
          projectVerYn: null,
          projectBizCd: 'CM',
          inDataType: null,
          runType: 'ONLINE',
          crtrNo: 'admin',
          crtDttm: '20250417154851',
          mdfyrNo: 'admin',
          mdfyDttm: '20250430163811',
          userNo: null,
          admin: false,
        },
        {
          projectId: 'demo1',
          projectNm: '룰프로젝트 데모 플로우3',
          hlpClsNm: 'com.theke.dicube.server.rule.helper.DiCubeRuleProjectHelperImplDefault',
          projectDesc: '룰프로젝트 데모 플로우3',
          projectUseYn: 'N',
          projectVerYn: null,
          projectBizCd: 'CM',
          inDataType: null,
          runType: 'ONLINE',
          crtrNo: 'admin',
          crtDttm: '20250826154448',
          mdfyrNo: 'admin',
          mdfyDttm: '20250826154448',
          userNo: null,
          admin: false,
        },
        {
          projectId: 'demo5',
          projectNm: '룰프로젝트 데모 플로우3',
          hlpClsNm: 'com.theke.dicube.server.rule.helper.DiCubeRuleProjectHelperImplDefault',
          projectDesc: '룰프로젝트 데모 플로우3',
          projectUseYn: 'Y',
          projectVerYn: null,
          projectBizCd: 'CM',
          inDataType: null,
          runType: 'ONLINE',
          crtrNo: 'admin',
          crtDttm: '20250819180250',
          mdfyrNo: 'admin',
          mdfyDttm: '20250819180250',
          userNo: null,
          admin: false,
        },
        {
          projectId: 'demo3',
          projectNm: '룰프로젝트 데모 플로우4',
          hlpClsNm: 'com.theke.dicube.server.rule.helper.DiCubeRuleProjectHelperImplDefault',
          projectDesc: '룰프로젝트 데모 플로우4',
          projectUseYn: 'N',
          projectVerYn: null,
          projectBizCd: 'CM',
          inDataType: null,
          runType: 'ONLINE',
          crtrNo: 'admin',
          crtDttm: '20250819175425',
          mdfyrNo: 'admin',
          mdfyDttm: '20250819175425',
          userNo: null,
          admin: false,
        },
        {
          projectId: 'RP_DEMO_CSS',
          projectNm: '룰프로젝트데모 신용평가',
          hlpClsNm: 'com.theke.dicube.server.rule.helper.DiCubeRuleProjectHelperImplDefault',
          projectDesc: '룰프로젝트데모 신용평가 전략입니다.',
          projectUseYn: 'Y',
          projectVerYn: null,
          projectBizCd: 'CM',
          inDataType: null,
          runType: 'ONLINE',
          crtrNo: 'admin',
          crtDttm: '20250410111421',
          mdfyrNo: 'admin',
          mdfyDttm: '20250509135022',
          userNo: null,
          admin: false,
        },
      ],
      projectVersion: [
        {
          projectId: 'RP_DEMO_CSS',
          projectNm: '룰프로젝트데모 신용평가',
          crtrNo: 'admin',
          crtDttm: '20250529173507',
          mdfyrNo: 'admin',
          mdfyDttm: '20250529173507',
          userNo: null,
          projectVer: 'v0005',
          projectVerNm: '룰프로젝트데모 신용평가 최초버전',
          projectVerDesc: '룰프로젝트데모 신용평가 전략입니다.',
          projectVerUseYn: 'Y',
          orgProjectVer: 'v0002',
          orgProjectVerNm: '룰프로젝트데모 신용평가 최초버전(v0002)',
          verStatCd: '10',
          distsYn: 'N',
          projectCnt: '12',
          item: null,
          log: null,
        },
        {
          projectId: 'RP_DEMO_CSS',
          projectNm: '룰프로젝트데모 신용평가',
          crtrNo: 'admin',
          crtDttm: '20250515154404',
          mdfyrNo: 'admin',
          mdfyDttm: '20250515154424',
          userNo: null,
          projectVer: 'v0004',
          projectVerNm: '룰프로젝트데모 신용평가 배포테스트4버전',
          projectVerDesc: '룰프로젝트데모 신용평가 배포테스트4버전',
          projectVerUseYn: 'Y',
          orgProjectVer: 'v0001',
          orgProjectVerNm: '룰프로젝트데모 신용평가 최초버전(v0001)',
          verStatCd: '10',
          distsYn: 'N',
          projectCnt: '12',
          item: null,
          log: null,
        },
        {
          projectId: 'RP_DEMO_CSS',
          projectNm: '룰프로젝트데모 신용평가',
          crtrNo: 'admin',
          crtDttm: '20250428114730',
          mdfyrNo: 'admin',
          mdfyDttm: '20250428114730',
          userNo: null,
          projectVer: 'v0003',
          projectVerNm: '룰프로젝트데모 신용평가 최초버전',
          projectVerDesc: '룰프로젝트데모 신용평가 전략입니다.',
          projectVerUseYn: 'Y',
          orgProjectVer: 'v0001',
          orgProjectVerNm: '룰프로젝트데모 신용평가 최초버전(v0001)',
          verStatCd: '20',
          distsYn: 'N',
          projectCnt: '12',
          item: null,
          log: null,
        },
        {
          projectId: 'RP_DEMO_CSS',
          projectNm: '룰프로젝트데모 신용평가',
          crtrNo: 'admin',
          crtDttm: '20250427015021',
          mdfyrNo: 'admin',
          mdfyDttm: '20250427015021',
          userNo: null,
          projectVer: 'v0002',
          projectVerNm: '룰프로젝트데모 신용평가 최초버전',
          projectVerDesc: '룰프로젝트데모 신용평가 전략입니다.',
          projectVerUseYn: 'Y',
          orgProjectVer: 'v0001',
          orgProjectVerNm: '룰프로젝트데모 신용평가 최초버전(v0001)',
          verStatCd: '20',
          distsYn: 'N',
          projectCnt: '12',
          item: null,
          log: null,
        },
        {
          projectId: 'RP_DEMO_CSS_FLOW2',
          projectNm: '룰프로젝트 데모 플로우2',
          crtrNo: 'admin',
          crtDttm: '20250613102114',
          mdfyrNo: 'admin',
          mdfyDttm: '20250613102114',
          userNo: null,
          projectVer: 'v0002',
          projectVerNm: '룰프로젝트 데모 플로우2 최초버전',
          projectVerDesc: '룰프로젝트 데모 플로우2',
          projectVerUseYn: 'Y',
          orgProjectVer: 'v0001',
          orgProjectVerNm: '룰프로젝트 데모 플로우2 최초버전(v0001)',
          verStatCd: '20',
          distsYn: 'N',
          projectCnt: '12',
          item: null,
          log: null,
        },
        {
          projectId: 'demo1',
          projectNm: '룰프로젝트 데모 플로우3',
          crtrNo: 'admin',
          crtDttm: '20250819175341',
          mdfyrNo: 'admin',
          mdfyDttm: '20250819175341',
          userNo: null,
          projectVer: 'v0001',
          projectVerNm: '룰프로젝트 데모 플로우3 최초버전',
          projectVerDesc: '룰프로젝트 데모 플로우3',
          projectVerUseYn: 'Y',
          orgProjectVer: 'v0000',
          orgProjectVerNm: '()',
          verStatCd: '10',
          distsYn: 'N',
          projectCnt: '12',
          item: null,
          log: null,
        },
        {
          projectId: 'demo3',
          projectNm: '룰프로젝트 데모 플로우4',
          crtrNo: 'admin',
          crtDttm: '20250819175414',
          mdfyrNo: 'admin',
          mdfyDttm: '20250819175414',
          userNo: null,
          projectVer: 'v0001',
          projectVerNm: '룰프로젝트 데모 플로우4 최초버전',
          projectVerDesc: '룰프로젝트 데모 플로우4',
          projectVerUseYn: 'Y',
          orgProjectVer: 'v0000',
          orgProjectVerNm: '()',
          verStatCd: '10',
          distsYn: 'N',
          projectCnt: '12',
          item: null,
          log: null,
        },
        {
          projectId: 'RP_DEMO_CSS_FLOW2',
          projectNm: '룰프로젝트 데모 플로우2',
          crtrNo: 'admin',
          crtDttm: '20250417154851',
          mdfyrNo: 'admin',
          mdfyDttm: '20250417154851',
          userNo: null,
          projectVer: 'v0001',
          projectVerNm: '룰프로젝트 데모 플로우2 최초버전',
          projectVerDesc: '룰프로젝트 데모 플로우2',
          projectVerUseYn: 'Y',
          orgProjectVer: 'v0000',
          orgProjectVerNm: '()',
          verStatCd: '20',
          distsYn: 'N',
          projectCnt: '12',
          item: null,
          log: null,
        },
        {
          projectId: 'RP_DEMO_CSS_BATCH_TEST',
          projectNm: '데모CSS배치테스트',
          crtrNo: 'admin',
          crtDttm: '20250728131323',
          mdfyrNo: 'admin',
          mdfyDttm: '20250728131323',
          userNo: null,
          projectVer: 'v0001',
          projectVerNm: '데모CSS배치테스트 최초버전',
          projectVerDesc: '데모CSS배치테스트',
          projectVerUseYn: 'Y',
          orgProjectVer: 'v0000',
          orgProjectVerNm: '()',
          verStatCd: '10',
          distsYn: 'N',
          projectCnt: '12',
          item: null,
          log: null,
        },
        {
          projectId: 'RP_DEMO_CSS',
          projectNm: '룰프로젝트데모 신용평가',
          crtrNo: 'admin',
          crtDttm: '20250410111421',
          mdfyrNo: 'admin',
          mdfyDttm: '20250410111421',
          userNo: null,
          projectVer: 'v0001',
          projectVerNm: '룰프로젝트데모 신용평가 최초버전',
          projectVerDesc: '룰프로젝트데모 신용평가 전략입니다.',
          projectVerUseYn: 'Y',
          orgProjectVer: 'v0000',
          orgProjectVerNm: '()',
          verStatCd: '20',
          distsYn: 'N',
          projectCnt: '12',
          item: null,
          log: null,
        },
        {
          projectId: 'RP_DEMO_CSS_STEP1',
          projectNm: '룰프로젝트 데모 플로우1',
          crtrNo: 'admin',
          crtDttm: '20250417154815',
          mdfyrNo: 'admin',
          mdfyDttm: '20250417154815',
          userNo: null,
          projectVer: 'v0001',
          projectVerNm: '룰프로젝트 데모 플로우1 최초버전',
          projectVerDesc: '룰프로젝트 데모 플로우1',
          projectVerUseYn: 'Y',
          orgProjectVer: 'v0000',
          orgProjectVerNm: '()',
          verStatCd: '10',
          distsYn: 'N',
          projectCnt: '12',
          item: null,
          log: null,
        },
        {
          projectId: 'demo5',
          projectNm: '룰프로젝트 데모 플로우3',
          crtrNo: 'admin',
          crtDttm: '20250819180250',
          mdfyrNo: 'admin',
          mdfyDttm: '20250819180250',
          userNo: null,
          projectVer: 'v0001',
          projectVerNm: '룰프로젝트 데모 플로우3 최초버전',
          projectVerDesc: '룰프로젝트 데모 플로우3',
          projectVerUseYn: 'Y',
          orgProjectVer: 'v0000',
          orgProjectVerNm: '()',
          verStatCd: '10',
          distsYn: 'N',
          projectCnt: '12',
          item: null,
          log: null,
        },
      ],
    };

    setProject(result.project);
    setVersion(result.projectVersion);
  }, []);

  // 프로젝트명에 매칭되는 버전
  // React.useEffect(() => {
  //   const matchingVersions = version.filter((v) => v.projectId === selectedProjectId);

  //   setFilteredVersions(matchingVersions);
  // }, [selectedProjectId, version]);

  console.log(project, version); // 프로젝트 데이터 요청
  console.log(selection); // 프로젝트 데이터 요청

  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  // padding -> 내부 요소간 여백
  const DrawerList = (
    // <Box sx={{ width: 600, padding: 3 }} role="presentation" onClick={toggleDrawer(false)}>  Box에 onClick을 지정해주면, 텍스트 박스를 클릭했을 때 닫히는 현상 발생
    <Box sx={{ width: 600, padding: 3 }} role="presentation" onClick={(e) => e.stopPropagation()}>
      <RuleDrawer />
    </Box>
  );

  // const filteredVersions = version.filter((v) => v.projectId === selectedProjectId);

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
        <Typography>룰 프로젝트 목록</Typography>
      </Box>

      <Box sx={{ p: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={3}>
            <Typography fontWeight="bold">룰프로젝트명</Typography>
          </Grid>
          <Grid item xs={12} md={9}>
            <Select
              fullWidth
              size="small"
              value={selection?.project?.projectId || ''} // 현재 선택된 항목값
              onChange={(e) => {
                setSelection({
                  project: project.find((prj) => prj.projectId === e.target.value),
                  version: '',
                });
              }}
              displayEmpty
            >
              <MenuItem value="">
                <em>룰프로젝트를 선택해주세요.</em>
              </MenuItem>

              {project?.map((rulePrj) => (
                <MenuItem key={rulePrj.projectId} value={rulePrj.projectId}>
                  {rulePrj.projectNm}
                </MenuItem>
              ))}
            </Select>
          </Grid>

          <Grid item xs={12} md={3}>
            <Typography fontWeight="bold">룰프로젝트 버전</Typography>
          </Grid>
          <Grid item xs={12} md={9}>
            <Select
              fullWidth
              size="small"
              value={selection?.version || ''}
              onChange={(e) => setSelection((prev) => ({ ...prev, version: e.target.value }))} // **
              displayEmpty
            >
              <MenuItem value="">
                <em>룰프로젝트 버전을 선택해주세요.</em>
              </MenuItem>

              {version
                .filter((v) => v.projectId === selection?.project?.projectId) // 선택한 프로젝트의 버전만 표시
                .map((rulePrjVer) => (
                  <MenuItem key={rulePrjVer.projectId} value={rulePrjVer.projectVer}>
                    {rulePrjVer.projectVer}
                  </MenuItem>
                ))}
            </Select>
          </Grid>
        </Grid>

        <Divider sx={{ my: 2 }} />

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-end', // 👉 우측 정렬
            gap: 2, // 👉 버튼 사이 간격 (theme.spacing * 2 = 16px)
          }}
        >
          <Button variant="contained" onClick={toggleDrawer(true)}>
            룰 프로젝트 생성
          </Button>
          <Drawer open={open} onClose={toggleDrawer(false)}>
            {DrawerList}
          </Drawer>
          <Button variant="contained">신규버전생성</Button>
          <Button variant="contained">룰편집</Button>
        </Box>
      </Box>
    </Card>
  );
}
