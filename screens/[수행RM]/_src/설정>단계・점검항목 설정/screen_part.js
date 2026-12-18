
(() => {
  const OPTIONS = ['분석','설계','개발','테스트'];
  const G1 = "월간보고/분석 산출물에서 Baseline 확정 및 고객 합의(공문·회의록 등) 근거를 확인. 근거가 없으면 '미확인'으로 처리하고 현장 점검 대상으로 전환한다.";
  const G2 = "월간보고 진척현황에서 기간경과율과 실적 진척율을 비교. 기간경과율 60% 미만 구간은 GAP 15%p, 이상 구간은 10%p를 초과하면 지연 신호로 본다.";

  /* 표준에서 제외된 Baseline 점검항목 — 단계별 점검항목 표에 '제외'로만 표시 (개수·점검 대상 아님).
     주요 일정 관리 > Baseline 관리의 합의 계획일 2개월 전부터 별도 도출 */
  /* Figma Text/Description 불릿 (Bullet * 6×6 · var(--neutral-500)) */
  const SVG_AST = '<svg width="6" height="6" viewBox="0 0 6 6" fill="none" aria-hidden="true"><path d="M3 .5v5M.83 1.75l4.34 2.5M.83 4.25l4.34-2.5" style="stroke:var(--neutral-500)" stroke-width="1" stroke-linecap="round"/></svg>';
  const BL_EXCL = {};   // setMaster()가 유형별로 채움
  /* 표준 점검항목 마스터 (단계별 + 공통) */
  const MASTER = {
    분석: [
      /* 분석·설계 Baseline 항목은 표준에서 제외 → BL_EXCL 참고 (고객 의견 반영) */
      {area:'일정', kpi:'WBS가 관리가능하게(Task 10일 이내) 작성·합의되었는가', g:[G1], when:'착수'},
      {area:'범위', kpi:'착수 전 주요사항(R&R·과업범위·Freezing)을 고객과 합의하였는가', g:[G1,G2], when:'착수'},
      {area:'범위', kpi:'전체 과업범위가 협력사 업무에 누락 없이 반영되었는가', g:[G1], when:'착수'},
      {area:'품질', kpi:'고객 승인 기준(검수조건)이 정의되었는가', g:[], when:'분석단계말'},
      {area:'범위', kpi:'요구사항 추적표가 작성되었는가', g:[], when:'분석단계말', defOff:true},
    ],
    설계: [
      {area:'범위', kpi:'화면/인터페이스 설계서가 요구사항과 추적 가능하게 작성되었는가', g:[G1], when:'설계단계말'},
      {area:'품질', kpi:'설계 산출물에 대한 고객 검토·승인을 받았는가', g:[G1,G2], when:'설계단계말'},
      {area:'일정', kpi:'상세 일정(WBS)이 설계 결과를 반영해 갱신되었는가', g:[], when:'설계단계말'},
    ],
    개발: [
      {area:'품질', kpi:'코딩 표준 및 코드 리뷰 체계가 운영되고 있는가', g:[G1], when:'개발 중'},
      {area:'일정', kpi:'개발 진척률이 계획 대비 관리되고 있는가', g:[G2], when:'상시(월간)'},
      {area:'범위', kpi:'변경 요청이 절차에 따라 승인·반영되고 있는가', g:[G1], when:'개발 중'},
      {area:'품질', kpi:'단위 테스트 결과가 기록되고 있는가', g:[], when:'개발단계말'},
    ],
    테스트: [
      {area:'품질', kpi:'통합/인수 테스트 계획이 고객과 합의되었는가', g:[G1], when:'테스트 착수'},
      {area:'품질', kpi:'결함 조치 현황이 추적·보고되고 있는가', g:[G2], when:'상시(주간)'},
      {area:'범위', kpi:'인수 기준 충족 여부가 확인되었는가', g:[], when:'테스트단계말'},
    ],
    공통: [
      {area:'공통', kpi:'주요 현안·리스크 대응 현황이 보고되고 있는가', g:[G1], when:'상시(월간)'},
      {area:'공통', kpi:'고객 요청·불만 대응 현황이 관리되고 있는가', g:[G1,G2], when:'상시(월간)', defOff:true},
      {area:'공통', kpi:'예비비 소진 현황이 관리되고 있는가', g:[], when:'상시(월간)'},
    ],
  };
  /* ===== 사업 유형별 실제 점검항목 (수행RM 점검항목 20261019 v1.1 · AD사업/HWSW사업/OS사업 시트, AiPMO2.0 포함 항목) =====
     stage: 단계, area: 영역, todo: PM To-Do 대상, when: 점검시점, g: 상세 가이드, ai: AI 점검 시 고려사항, note: 비고 */
  const TYPE_ITEMS = {"AD 사업":[{"stage":"공통","kpi":"범위·일정·비용에 영향을 주는 고객 요청 또는 불만이 있습니까?","when":"상시","area":"고객","todo":true,"g":["요청·불만 내용과 범위·일정·비용 영향도 확인","범위 외 요청은 변경관리(CR) 절차 등록 여부 확인","협의 결과는 회의록·공문으로 증적 확보","2개월 이상 미해결 시 고객 임원 채널 협의 검토"],"ai":". Y인 경우 Risk임(정상값 : N) . 분석자료에 기재되지 않았으면 미확인이 아닌 'N'로 판단"},{"stage":"공통","kpi":"이번 달 손실예비비 사용이 있었습니까?","when":"상시","area":"비용","todo":true,"g":["사용 사유와 금액, 사용 전 대안 검토 여부 확인","근본 원인이 범위 변경인 경우 고객 정산 가능 여부 확인","누적 사용률이 기간경과율을 크게 상회하면 잔여 예비비로 사업 완료 가능한지 재산정"],"ai":". Y인 경우 Risk임(정상값 : N) . 분석자료에 기재되지 않았으면 미확인이 아닌 'N'로 판단"},{"stage":"공통","kpi":"자사/외주 인력이 계획에 따라 확보되어 적시에 투입되었습니까?","when":"각 단계 초","area":"인력","todo":false,"g":["Teaming Guide 기준 필수인력 미달시 대응방안 협의/작성","당사/BP 각 영역별 핵심인력 확보여부, 미달 영역의 대응방안을 수립 . 필요시 전사 Rolling 조직과 가용인력 확인"],"ai":"각 단계 착수시점 1회성"},{"stage":"공통","kpi":"고객사 현업이 계약 시 합의한 R&R에 따라 프로젝트에 참여하고 있습니까?","when":"각 단계 초","area":"고객","todo":false,"g":["Product Owner 참여,고객사 IT(운영) 인력참여, R&C 부여여부 등 참여 미흡 시 고객사에 공식 요청 e.g. 분석/설계 주도적 참여, 단위테스트 부터 참여 정도, 통합테스트 시나리오 작성 참여도 등"],"ai":"1회성"},{"stage":"공통","kpi":"WBS 기간경과율 대비 실적진척율이 계획 범위 내입니까?","when":"상시","area":"일정","todo":true,"g":["원인분석 및 대응방안 수립 . 진척미비 주요원인/Fact 파악하고 Catch-up 방안수립/실행 . 일정 Re-plan을 통해 진척율을 맞추고 있다면 근본원인 파악 및 추가 Risk 분석 필요"],"ai":". PM Monthly이외 자료에서 진척율 없다고 PM To-Do로 도출하면 안됨 . 점검항목은 Y/N으로 판단하되, AI분석결과는수치를 보여줌 . PM Monthly에 수치가 없으면 PM To-Do에 진척률 작성을 도출하고, 진척률 저하된 경우는 만회계획 수립할 것을 PM To-Do로 식별"},{"stage":"분석","kpi":"전체 과업범위가 협력업체 업무 범위에 누락 없이 반영되어 있습니까?","when":"분석 초","area":"범위","todo":false,"g":["수행업무범위관련 Risk 대비필요 . 착수: 도급업무내역서, 사업수행계획서 상 BP 수행범위 명시여부확인 . Baseline 설정 시 업무범위 외 영역 발생 여부 점검","범위 내·외 판단이 필요한 건은 협력사와 합의하고 증적 확보"],"ai":"1회성"},{"stage":"분석","kpi":"프로젝트 착수 전 주요 사항(고객 R&R, 과업범위, Baseline 합의 일정, 변경관리 절차, Freezing 시점)을 고객과 합의하였습니까? * 비고: 사업수행계획서 반영 및 승인 공문 등 합의 근거 확보 포함","when":"분석 초","area":"범위","todo":true,"g":["시점: 착수 후 2주 이내 작성 및 고객 제출","필수 작성 Contents . 사업범위, PJT 조직도, 고객사/수행사 R&R . 적용방법론, WBS 및 일정 계획 (Baseline합의, AS-IS Freezing 시점 등) . 변경관리 기준/절차, 검수조건"],"ai":"1회성"},{"stage":"분석","kpi":"WBS가 관리가능하게(Task기간 10일이내 상세화) 작성되고 고객과 합의되어 진척관리에 활용되고 있습니까?","when":"분석 초","area":"일정","todo":false,"g":["Task 10일 이내로 상세화하고 공정·관리 방법론 테일러링 반영","고객 합의 후 진척관리에 실제 활용"],"ai":"1회성"},{"stage":"분석","kpi":"분석단계 산출물 템플릿이 작성되고 작성 수준을 고객과 합의하였습니까?","when":"분석 초","area":"품질","todo":false,"g":["분석단계 산출물 목록과 템플릿을 작성하고 작성 수준(Contents 상세도)을 고객과 합의","미합의 시 단계 착수 후 2주 내 합의 요청","합의 결과는 회의록·메일 등 증적으로 확보"],"ai":"1회성"},{"stage":"분석","kpi":"분석 Baseline을 설정하였습니까?","when":"분석 말","area":"범위","todo":true,"g":["고객사/현업/운영인력 참가 확인","시점: 분석/설계단계 완료 후 2주 이내","고객 사인, e-Mail, 회의록 등 승인 증적 확보 내용","합의 요청 후 2주 경과 시, 공문 발송을 통해 Baseline 합의"],"ai":"1회성, 분석단계말에 점검항목으로 나와야 함"},{"stage":"설계","kpi":"설계단계 산출물 템플릿이 작성되고 작성 수준을 고객과 합의하였습니까?","when":"설계 초","area":"품질","todo":false,"g":["설계단계 산출물 목록과 템플릿을 작성하고 작성 수준(Contents 상세도)을 고객과 합의","미합의 시 단계 착수 후 2주 내 합의 요청","합의 결과는 회의록·메일 등 증적으로 확보"],"ai":"1회성"},{"stage":"설계","kpi":"단위 테스트 준비 (환경, 데이터, 단위테스트 케이스)가 완료되었습니까?","when":"설계 말","area":"품질","todo":false,"g":["미비 내역 확인 및 원인 분석","단계 완료시점부터 2주 내 수행 및 보완"],"ai":"1회성, 설계단계말에 점검항목으로 나와야 함"},{"stage":"설계","kpi":"개발계획(프로그램 목록, 난이도·중요도·우선순위, 생산성 고려, 진척률 관리 방안)이 수립되고 고객 검토를 받았습니까?","when":"설계 말","area":"일정","todo":false,"g":["개발계획에 중요도·우선순위·난이도 분포가 포함되었는지 확인 (전환 프로그램 포함)","미비 시 분석·설계 Baseline 설정 후 2주 내 고객 검토 요청"],"ai":"1회성, 설계단계말에 점검항목으로 나와야 함"},{"stage":"설계","kpi":"설계 Baseline을 설정하였습니까?","when":"설계 말","area":"범위","todo":true,"g":["고객사/현업/운영인력 참가 확인","시점: 분석/설계단계 완료 후 2주 이내","고객 사인, e-Mail, 회의록 등 승인 증적 확보 내용","합의 요청 후 2주 경과 시, 공문 발송을 통해 Baseline 합의"],"ai":"1회성, 설계단계말에 점검항목으로 나와야 함"},{"stage":"개발","kpi":"설계 완료 후 산정한 개발 공수를 현재 일정·투입 계획으로 감당 가능합니까?","when":"개발 초","area":"범위","todo":false,"g":["설계 완료 시점 기준으로 개발 공수를 재산정하고 계약 시점과 비교","현 일정·투입 계획으로 감당 불가 시 대응 방안 수립 . 투입 인력 증원, 일정 조정, 범위 축소 중 가능한 방안 검토","대응 방안으로 해소되지 않는 경우 전사 PMO에 PRB 개최 요청"],"ai":"1회성"},{"stage":"개발","kpi":"MTP(Master Test Plan)가 작성되었으며, 통합테스트를 위한 대상,범위,일정이 상세화하여 작성되었습니까?","when":"개발 말","area":"품질","todo":false,"g":["통합테스트 시나리오/케이스 고객 작성/점검 여부확인 (테스트 진입전 사전 고객사 주도작성 필요에 대해 합의 필요, 사업수행계획서에 R&R 명기 필요)","미비시 테스트 단계 진입 1달전까지는 고객사에 공문 발송, 요청"],"ai":"1회성, 개발단계말에 점검항목으로 나와야 함"},{"stage":"개발","kpi":"프로그램 개발 진척이 계획 대비 정상 수준이며, 미달 시 만회 계획이 수립되어 있습니까?","when":"개발 상시","area":"일정","todo":false,"g":["업무별/산출물별 미비내역 여부 확인","BP/당사/고객사별 진척 Workflow 미비내역 여부 확인","원인 분석 및 대응 방안 수립","경과 기간별 진척률 미달 시: PRB 개최하고 2주 내 진척률 만회 *PRB: 변경 계약/범위 축소/추가인력 투입 의사결정"],"ai":"[PiMS 기준] 개발단계 기간경과율 진척율 GAP기준으로 판단 1) 기간경과율 60% 미만 . 안전 : GAP 5%미만 . 경계 : GAP 5~10%미만 . 위험 : GAP 10%이상 2) 기간경과율 60% 이상 . 안전 : GAP 2.5%미만 . 경계 : GAP 2.5~5%미만 . 위험 : GAP 5%이상"},{"stage":"개발","kpi":"AS-IS Freezing 시점에 대해 고객과 합의가 되었습니까?","when":"개발 말","area":"범위","todo":true,"g":["시점: 통합테스트 진입 전","Freezing 선언 후, SR 반영 요구는 별도 비용이 발생됨을 명시","미비시 고객사에 단계 완료 후 2주 내 공문발송"],"ai":"1회성, 개발단계말에 점검항목으로 나와야 함"},{"stage":"테스트","kpi":"진행 중인 통합테스트 차수가 계획된 일정 내 완료되었거나 정상 진행 중이며, 지연 시 만회 계획이 수립되어 있습니까?","when":"테스트 상시","area":"일정","todo":false,"g":["지연 차수의 원인(결함 재수행·환경·인력) 파악 및 만회 계획 수립","최종 차수 완료 예정일이 오픈 일정을 초과하는지 확인하고, 초과 시 차수 통합 또는 범위 조정 검토"],"ai":""},{"stage":"테스트","kpi":"통합테스트 결과(PASS율, 결함 처리 현황)가 오픈 일정에 영향을 주지 않는 수준입니까?","when":"테스트 상시","area":"품질","todo":false,"g":["미해결 결함의 심각도별 분류 및 조치 완료일 지정","중대 결함 미해결 시 오픈 일정 조정 또는 조건부 오픈 검토","PASS율 미달 업무의 재테스트 계획 수립"],"ai":""},{"stage":"테스트","kpi":"Cut over 계획서를 작성하고 필요시 상황실 운영계획을 포함하여 고객과 합의가 이루어 졌습니까?","when":"테스트 말","area":"일정","todo":true,"g":["통합테스트 마지막 차수 전까지 Cut-over 상세계획 수립","전환 일자·절차·역할·롤백 기준 포함, 필요시 상황실 운영계획 작성","고객 합의 및 관련 조직 공유, 증적 확보"],"ai":"1회성, 테스트단계말에 점검항목으로 나와야 함"},{"stage":"테스트","kpi":"성능 목표와 측정 조건(측정 구간, 대상 거래 등)이 고객과 합의되었습니까?","when":"테스트 초","area":"품질","todo":false,"g":["RFP/제안서 내 성능 목표 확인","분석 단계 기본성능목표 확인","WBS 에서 설정한 성능테스트 진입 2주 전 합의 요청"],"ai":"1회성"},{"stage":"테스트","kpi":"데이터 이행 리허설이 수행되었으며, Cut-over에 영향을 주는 특이사항이 식별된 경우 조치가 완료되었습니까?","when":"테스트 말","area":"품질","todo":false,"g":["통합테스트 전 데이터 1차 적재 완료 여부 확인","리허설에서 식별된 특이사항의 조치 완료 및 재검증","Cut-over 영향 항목은 이행 계획에 반영"],"ai":"1회성, 테스트단계말에 점검항목으로 나와야 함"}],"HW/SW사업":[{"stage":"공통","kpi":"범위·일정·비용에 영향을 주는 고객 요청 또는 불만이 있습니까?","when":"상시","area":"고객","todo":true,"g":["요청·불만 내용과 범위·일정·비용 영향도 확인","범위 외 요청은 변경관리(CR) 절차 등록 여부 확인","협의 결과는 회의록·공문으로 증적 확보","2개월 이상 미해결 시 고객 임원 채널 협의 검토"],"ai":". Y인 경우 Risk임(정상값 : N) . 분석자료에 기재되지 않았으면 미확인이 아닌 'N'로 판단","note":""},{"stage":"공통","kpi":"이번 달 손실예비비 사용이 있었습니까?","when":"상시","area":"비용","todo":true,"g":["사용 사유와 금액, 사용 전 대안 검토 여부 확인","근본 원인이 범위 변경인 경우 고객 정산 가능 여부 확인","누적 사용률이 기간경과율을 크게 상회하면 잔여 예비비로 사업 완료 가능한지 재산정"],"ai":". Y인 경우 Risk임(정상값 : N) . 분석자료에 기재되지 않았으면 미확인이 아닌 'N'로 판단","note":""},{"stage":"공통","kpi":"자사/외주 인력이 계획에 따라 확보되어 적시에 투입되었습니까?","when":"각 단계 초","area":"인력","todo":false,"g":["Teaming Guide 기준 필수인력 미달 시 대응방안 협의/작성 . 당사/협력사 각 영역별 핵심인력 확보 여부 확인 . 필요시 전사 Rolling 조직과 가용인력 확인"],"ai":"- 각 단계 착수 시점 1회성","note":""},{"stage":"공통","kpi":"WBS 기간경과율 대비 실적진척율이 계획 범위 내입니까?","when":"상시","area":"일정","todo":true,"g":["진척 미달 주요 원인/Fact 파악, Catch-up 방안 수립·실행 여부 지속 확인","납품 대기로 인한 정체인지 수행 지연인지 구분하여 판단","일정 Re-plan으로 진척을 맞춘 경우 근본원인 파악 및 별도 Risk 평가"],"ai":"- 기준은 AD사업과 동일하게","note":""},{"stage":"분석","kpi":"프로젝트 착수 전 주요 사항(고객 R&R, 과업범위, Baseline 합의 일정, 변경관리 절차, Freezing 시점)을 고객과 합의하였습니까?","when":"분석 초","area":"범위","todo":true,"g":["착수 후 2주 이내 작성 및 고객 제출","필수 Contents: 사업범위, 조직도, 고객사/수행사 R&R, 도입 품목 범위, 일정 계획(Baseline 합의 시점), 변경관리 기준/절차, 검수 조건","주요 관리계획 미비 시 부속문서로 보완 요청"],"ai":"- 1회성","note":"사업수행계획서 반영 및 승인 공문 등 합의 근거 확보 포함"},{"stage":"분석","kpi":"WBS가 관리가능하게(Task 기간 10일 이내 상세화) 작성되고 고객과 합의되어 진척관리에 활용되고 있습니까?","when":"분석 초","area":"일정","todo":false,"g":["Task 10일 이내 상세화 권고","발주·납품·설치·검수 일정이 Task로 반영되었는지 확인","미흡 판단 시 보완 요구/협의"],"ai":"- 1회성","note":""},{"stage":"분석","kpi":"공식 산출물이 정의되고 템플릿이 작성되어 고객과 합의 되었습니까?","when":"분석 초","area":"품질","todo":false,"g":["미비 시 2주 내 템플릿 작성 및 고객 합의 요청","인프라 특성상 구성도·설치내역서·검수조서 포함 여부 확인"],"ai":"- 분석·설계 착수 시점 1회성","note":""},{"stage":"분석","kpi":"고객 책임 준비항목의 일정이 확정되었습니까?","when":"분석 초","area":"고객","todo":false,"g":["상면·전원·회선·인허가 등 고객 준비 항목과 완료 목표일 목록화","미확정 시 착수 후 2주 내 고객에 공식 요청","지연 시 설치 일정 영향도 산정하여 고객에 통보"],"ai":"- 1회성","note":"상면·전원·회선 등 고객 준비 항목 있는 경우"},{"stage":"설계","kpi":"공식 산출물이 정의되고 템플릿이 작성되어 고객과 합의 되었습니까?","when":"설계 초","area":"품질","todo":false,"g":["미비 시 2주 내 템플릿 작성 및 고객 합의 요청","인프라 특성상 구성도·설치내역서·검수조서 포함 여부 확인"],"ai":"- 분석·설계 착수 시점 1회성","note":""},{"stage":"설계","kpi":"도입 품목 및 시스템 구성 Baseline이 설정되고 고객과 합의되었습니까?","when":"설계 말","area":"범위","todo":true,"g":["품목·규격·수량 확정 내역서 작성 후 고객 합의","합의 요청 후 2주 경과 시 공문 발송","Baseline 이후 변경은 변경관리 절차 적용임을 고객에 명시"],"ai":"- 1회성 - 설계단계말에 점검항목으로 도출","note":""},{"stage":"구축","kpi":"도입 품목 변경이 발생한 경우 변경관리 절차에 따라 처리되고 있습니까?","when":"구축 상시","area":"범위","todo":true,"g":["변경 건별 수량·금액·납기 영향 산정","고객 합의 및 증적 확보, 필요시 변경계약 추진"],"ai":"- 변경 미발생 시 Y","note":""},{"stage":"구축","kpi":"설치 및 구성 작업이 계획대로 진행되고 있습니까?","when":"구축 상시","area":"일정","todo":true,"g":["지연 원인이 납품·인력·고객 준비 중 어느 것인지 구분","원인별 대응방안 수립 및 만회 계획 확인"],"ai":"","note":""},{"stage":"구축","kpi":"고객 책임 준비항목이 완료되었습니까?","when":"구축 초","area":"고객","todo":false,"g":["미완료 항목과 설치 영향도 정리하여 고객에 통보","계획일까지 미완료 시 공문 발송 및 일정 영향 증적 확보"],"ai":"- 1회성","note":""},{"stage":"테스트","kpi":"성능 목표가 수립되고 검증이 수행되었습니까?","when":"테스트 말","area":"품질","todo":false,"g":["성능 목표 미수립 시 테스트 착수 전 고객 합의 요청","목표 미달 시 병목 구간 분석 및 튜닝 방안 수립"],"ai":"- 1회성","note":""},{"stage":"테스트","kpi":"이행 계획이 수립되고 고객과 합의되었습니까?","when":"테스트 말","area":"일정","todo":true,"g":["이행 일자·절차·역할·비상계획 포함하여 작성","고객 합의 및 관련 조직 공유","미수립 시 이행 예정일 4주 전까지 합의 요청"],"ai":"- 1회성","note":""},{"stage":"테스트","kpi":"테스트 결함의 조치가 완료되었습니까?","when":"테스트 말","area":"품질","todo":false,"g":["결함 건별 조치 완료일 지정","미조치 결함의 검수·이행 영향도 판단","중대 결함 미조치 시 이행 연기 검토"],"ai":"","note":""}],"OS 사업":[{"stage":"공통","kpi":"범위·일정·비용에 영향을 주는 고객 요청 또는 불만이 있습니까?","when":"상시","area":"고객","todo":true,"g":["요청·불만 내용과 범위·일정·비용 영향도 확인","범위 외 요청은 변경관리(CR) 절차 등록 여부 확인","협의 결과는 회의록·공문으로 증적 확보","2개월 이상 미해결 시 고객 임원 채널 협의 검토"],"ai":". Y인 경우 Risk임(정상값 : N) . 분석자료에 기재되지 않았으면 미확인이 아닌 'N'로 판단","note":""},{"stage":"공통","kpi":"이번 달 손실예비비 사용이 있었습니까?","when":"상시","area":"비용","todo":true,"g":["사용 사유와 금액, 사용 전 대안 검토 여부 확인","근본 원인이 범위 변경인 경우 고객 정산 가능 여부 확인","누적 사용률이 기간경과율을 크게 상회하면 잔여 예비비로 사업 완료 가능한지 재산정"],"ai":". Y인 경우 Risk임(정상값 : N) . 분석자료에 기재되지 않았으면 미확인이 아닌 'N'로 판단","note":""},{"stage":"인수인계/착수","kpi":"인수 대상 시스템과 자산·라이선스 실사가 완료되었습니까?","when":"단계 초","area":"범위","todo":false,"g":["실사 범위(시스템 구성·수량·버전, 자산 목록, 라이선스 유지보수 만료일) 확인","미완료 시 운영 안정화 일정에 미치는 영향 산정","기존 운영사 비협조 시 고객 통해 공식 요청"],"ai":"- 1회성 - '일부 완료'는 N으로 판정하고 잔여 범위 함께 추출","note":""},{"stage":"인수인계/착수","kpi":"실사 결과가 계약 내용(운영 범위·업무량·원가)과 일치합니까?","when":"단계 초","area":"범위","todo":false,"g":["운영 범위·업무량·원가 차이를 항목별로 정리","차이 발생 시 계약 변경 또는 정산 협의 진행"],"ai":"- 1회성 - 차이 기재되었으나 정산·협의 계획 미기재 시 PM To-Do로 도출 - 차이 규모(금액·업무량) 수치 함께 제시","note":""},{"stage":"인수인계/착수","kpi":"운영계획(구성·변경·성능·장애·가용성·보안 관리)이 고객과 합의되었습니까?","when":"단계 초","area":"범위","todo":true,"g":["구성·변경·성능·장애·가용성·보안 관리 계획 포함 여부 확인","착수 후 1개월 내 작성 및 고객 합의"],"ai":"- 1회성","note":""},{"stage":"인수인계/착수","kpi":"기존 운영 주요 인력을 포함하여 계획에 따라 자사/외주 인력이 적시에 투입되었습니까?","when":"단계 초","area":"인력","todo":false,"g":["기존 운영 인력 승계 협의 결과 확인","핵심 인력 공백은 대체 인력 지정 및 교육 계획 수립"],"ai":"- 1회성","note":""},{"stage":"운영중","kpi":"SLA 미달로 인한 페널티가 발생했습니까?","when":"상시","area":"품질","todo":true,"g":["미달 지표와 원인 확인, 개선 계획 수립 여부 점검","페널티 발생 시 수익 영향 산정 및 보고","반복 미달 시 SLA 개정 필요성 검토"],"ai":"- Y인 경우 Risk임(정상값 : N) . 분석자료에 기재되지 않았으면 미확인이 아닌 'N'로 판단 - 미달 내용 기재되고 개선 계획 미기재 시 PM To-Do로 도출","note":""},{"stage":"운영중","kpi":"정보시스템 사용 및 고객 서비스 수준에 심각한 영향을 미치는 장애가 발생하였습니까?","when":"상시","area":"품질","todo":true,"g":["장애 원인 분석 및 재발방지 대책 수립 여부 확인","동일 유형 반복 시 구조적 원인(인력 숙련도·절차 미비) 점검","중대 장애는 고객 보고 및 조치 증적 확보"],"ai":"- Y인 경우 Risk임(정상값 : N) . 분석자료에 기재되지 않았으면 미확인이 아닌 'N'로 판단 - 발생 기재되었으나 원인·재발방지 대책 미기재 시 PM To-Do로 도출","note":"심각도 1 이상"},{"stage":"운영중","kpi":"계약 범위 외 요청을 별도 정산 절차로 처리하고 있습니까?","when":"상시","area":"범위","todo":false,"g":["범위 외 요청 목록과 처리 방식 확인","무상 처리가 관행화된 경우 고객과 범위 재협의","누적 공수를 산정하여 계약 갱신 협상 근거로 확보"],"ai":"","note":""},{"stage":"운영중","kpi":"운영 인력의 이탈 없이 계획 인력이 유지되고 있습니까?","when":"상시","area":"인력","todo":false,"g":["이탈 인력의 충원 계획·완료 예정일 확인","핵심 인력 이탈 시 인수인계 완료 여부 점검","반복 이탈 시 협력사 인력 운영 구조 점검"],"ai":"- 이탈 기재되었으나 충원 계획·완료 예정일 미기재 시 PM To-Do로 도출","note":""}]};
  /* 유형별 단계 점검항목 그룹(매핑 옵션) */
  const TYPE_OPTS = {'AD 사업':['분석','설계','개발','테스트'], 'HW/SW사업':['분석','설계','구축','테스트'], 'OS 사업':['인수인계/착수','운영중']};
  /* 표준에서 제외 → 주요 일정 관리 > Baseline 관리로 이관되는 Baseline 항목 */
  const BL_KPI = {'AD 사업':{분석:'분석 Baseline을 설정하였습니까?', 설계:'설계 Baseline을 설정하였습니까?'},
                  'HW/SW사업':{설계:'도입 품목 및 시스템 구성 Baseline이 설정되고 고객과 합의되었습니까?'}};
  /* 프로젝트 유형에 맞춰 표준 점검항목 마스터·매핑 옵션·Baseline 제외 항목 교체 */
  const TODO_DESC = '사업수행계획서 반영 및 승인 공문 등 합의 근거 확보 포함';   /* Figma 1624:148213 Text/Description 예시 문구 (목업용) */
  function setMaster(t){
    if (!TYPE_ITEMS[t]) return;
    Object.keys(MASTER).forEach(k => delete MASTER[k]);
    OPTIONS.splice(0, OPTIONS.length, ...TYPE_OPTS[t]);
    [...OPTIONS, '공통'].forEach(k => { MASTER[k] = []; });
    Object.keys(BL_EXCL).forEach(k => delete BL_EXCL[k]);
    TYPE_ITEMS[t].forEach(it => {
      const x = {area:it.area, kpi:it.kpi, g:it.g, when:it.when, todo:it.todo, ai:it.ai, note:it.note || (it.todo ? TODO_DESC : '')};   // PM To-Do 항목: 비고 없으면 Figma 예시 Description 노출
      if (BL_KPI[t] && BL_KPI[t][it.stage] === it.kpi) BL_EXCL[it.stage] = x; else (MASTER[it.stage] || (MASTER[it.stage] = [])).push(x);
    });
  }
  setMaster('HW/SW사업');   // 기본 프로젝트 유형
  const defaultOff = () => new Set(Object.entries(MASTER).flatMap(([k,arr]) => arr.map((it,i)=>it.defOff?`${k}-${i}`:null).filter(Boolean)));

  const mkRow = (no, name, map) => ({no, name, map, common:true, off:defaultOff()});
  /* 프로젝트 유형별 단계 (단계명, 점검항목 매핑) — 프로젝트 유형 SelectBox 와 연동 */
  const TYPE_STAGES = {
    'AD 사업':   [['분석',['분석']], ['설계',['설계']], ['개발',['개발']], ['테스트',['테스트']]],
    'HW/SW사업': [['착수/분석',['분석']], ['설계',['설계']], ['구축',['구축']], ['테스트',['테스트']]],
    'OS 사업':   [['인수인계/착수',['인수인계/착수']], ['운영중',['운영중']]],   // OS 사업 전용 단계 점검항목
  };
  const st = {
    rows: TYPE_STAGES['HW/SW사업'].map(([n,m],k) => mkRow(k+1, n, m)),   // 기본 프로젝트 유형: HW/SW사업
    sel:2, tab:2, open:null, kb:-1, saved:false, flash:null,
    checked: new Set(),   // 단계/기간 표에서 체크된 행 (row 객체)
  };
  st.rows.forEach(r => r.chk2 = new Set());   // 단계별 점검항목에서 체크된 항목 키

  const $ = s => document.querySelector(s);
  /* 체크박스: state = true | false | 'mixed' */
  const cbHTML = (state, attrs='', dis=false, label='선택') =>
    `<span class="cb ${state===true?'on':''} ${state==='mixed'?'mixed':''} ${dis?'dis':''}" role="checkbox" aria-checked="${state}" aria-label="${label}" ${dis?'aria-disabled="true"':'tabindex="0"'} ${dis?'':attrs}>${state===true?'<img src="data:image/svg+xml;base64,PHN2ZyBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiB2aWV3Qm94PSIwIDAgMTAgMTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSJpY29uIj4KPHBhdGggaWQ9Ikljb25zIChTdHJva2UpIiBkPSJNOC4xMjQzOSAyLjI1NjE2QzguMzY4MyAyLjAxMTk2IDguNzYzOTUgMi4wMTIyNyA5LjAwODE4IDIuMjU2MTZDOS4yNTIzNyAyLjUwMDA2IDkuMjUzMjYgMi44OTU3MiA5LjAwOTQgMy4xMzk5NUw0LjQxMjIzIDcuNzQzMjNDNC4yOTA4MSA3Ljg2NDgxIDQuMTIzNzkgNy45MzEwMiAzLjk1MjAzIDcuOTI2MzNDMy43ODA1MiA3LjkyMTUyIDMuNjE4NTIgNy44NDY2IDMuNTA0MDMgNy43MTg4MUwwLjk2ODYyOCA0Ljg4NTU2QzAuNzM4NDk4IDQuNjI4MzcgMC43NjAyOTkgNC4yMzMxOCAxLjAxNzQ2IDQuMDAyOTlDMS4yNzQ2MiAzLjc3MzIxIDEuNjY5OTIgMy43OTQ4NyAxLjkwMDAyIDQuMDUxODJMMy45OTM1MyA2LjM5MTkxTDguMTI0MzkgMi4yNTYxNloiIGZpbGw9IiM1RjY2NzUiLz4KPC9nPgo8L3N2Zz4K" width="10" height="10" alt="">':''}</span>`;
  const allState = (n, total) => total===0 || n===0 ? false : n===total ? true : 'mixed';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const ordered = m => OPTIONS.filter(o => m.includes(o));
  const label = m => m.length ? m.join('+') : '없음';   // 체크한 순서대로 표기 (r.map 은 선택 순서 유지)
  const groupsOf = r => [...ordered(r.map), ...(r.common?['공통']:[])];
  function countOf(r){
    let total=0, on=0;
    groupsOf(r).forEach(k => MASTER[k].forEach((_,i)=>{ total++; if(!r.off.has(`${k}-${i}`)) on++; }));
    if (r.common) added.forEach((_,i)=>{ total++; if(!r.off.has(`add-${i}`)) on++; });
    if (r.blxIn) groupsOf(r).forEach(k => { if (BL_EXCL[k] && r.blxIn.has(k)) { total++; on++; } });   // 포함으로 켠 Baseline 제외 항목
    return {on, total};
  }

  /* ---------- SelectBox ---------- */
  function sbHTML(map, i, open, kb) {
    /* Figma 314:613963 — 2개 이상 매핑: 링크 아이콘+갯수 배지 / 1개·없음: 아이콘 없이 텍스트만 */
    const lock = map.length > 1 ? `<span class="mbadge" title="${map.length}개 단계 점검항목 매핑"><svg width="10" height="10" viewBox="0 0 9.76074 5.25977" fill="none" aria-hidden="true"><path d="M3.53027 0C3.7399 0.000210904 3.91006 0.170229 3.91016 0.379883C3.91016 0.589621 3.73996 0.759555 3.53027 0.759766H2.62988C2.13406 0.759863 1.65822 0.957011 1.30762 1.30762C0.957025 1.65826 0.759814 2.13404 0.759766 2.62988C0.759766 3.12571 0.957096 3.60148 1.30762 3.95215C1.65822 4.30276 2.13406 4.4999 2.62988 4.5H3.53027C3.7399 4.50021 3.91006 4.67023 3.91016 4.87988C3.91016 5.08962 3.73996 5.25955 3.53027 5.25977H2.62988C1.9325 5.25967 1.26364 4.98239 0.770508 4.48926C0.277459 3.99606 0 3.32727 0 2.62988C4.85127e-05 1.93247 0.277387 1.26368 0.770508 0.770508C1.26364 0.277373 1.9325 9.70291e-05 2.62988 0H3.53027ZM7.13086 0C7.82819 0.000103418 8.49711 0.277436 8.99023 0.770508C9.48329 1.26367 9.76069 1.93252 9.76074 2.62988C9.76074 3.32727 9.48328 3.99606 8.99023 4.48926C8.49711 4.98239 7.82824 5.25966 7.13086 5.25977H6.23047C6.0206 5.25977 5.85059 5.08975 5.85059 4.87988C5.85068 4.6701 6.02066 4.5 6.23047 4.5H7.13086C7.62667 4.4999 8.10252 4.30275 8.45312 3.95215C8.80364 3.60148 9 3.1257 9 2.62988C8.99995 2.13409 8.80365 1.65825 8.45312 1.30762C8.10253 0.957074 7.62663 0.759869 7.13086 0.759766H6.23047C6.0206 0.759766 5.85059 0.589751 5.85059 0.379883C5.85068 0.170099 6.02066 0 6.23047 0H7.13086ZM6.67969 2.25C6.88947 2.25 7.06041 2.42013 7.06055 2.62988C7.06055 2.83975 6.88956 3.00977 6.67969 3.00977H3.08008C2.87038 3.00957 2.7002 2.83963 2.7002 2.62988C2.70033 2.42025 2.87046 2.2502 3.08008 2.25H6.67969Z" style="fill:var(--green-600)"/></svg><b>${map.length}</b></span>` : '';
    const txt = map.length ? `<span class="tx">${esc(label(map))}</span>` : '<span class="tx none">없음 (매핑 안함)</span>';
    const trig = `<button type="button" class="sb-trig" title="${map.length?esc(label(map)):''}" data-idx="${i}" data-act="toggleOpen" aria-haspopup="listbox" aria-expanded="${open}">
        ${lock}${txt}
        <span class="ico10"><img src="data:image/svg+xml;base64,PHN2ZyBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjgiIGhlaWdodD0iOCIgdmlld0JveD0iMCAwIDggOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9Ikljb24vTW9uby9GaWxsZWQvQ2hldnJvbi9VcCI+CjxwYXRoIGlkPSJWZWN0b3IiIGQ9Ik00LjM3NDQxIDIuMzAwMzFMNi43NzM2NyA1LjA0MTAxQzcuMDU2NjYgNS4zNjQyOCA2LjgyNzA5IDUuODcwMzUgNi4zOTc0NSA1Ljg3MDM1SDEuNjAxMjJDMS4xNzE3IDUuODcwMzUgMC45NDIwOSA1LjM2NDUgMS4yMjQ4NiA1LjA0MTE5TDMuNjIxODQgMi4zMDA0OEMzLjgyMDk5IDIuMDcyNzcgNC4xNzUxNSAyLjA3MjY5IDQuMzc0NDEgMi4zMDAzMVoiIGZpbGw9IiM1RjY2NzUiLz4KPC9nPgo8L3N2Zz4K" width="8" height="8" class="flip" alt=""></span></button>`;
    if (!open) return `<div class="sb">${trig}</div>`;
    const items = [{k:'없음', t:'없음 (매핑 안함)', on:!map.length}].concat(OPTIONS.map(o => ({k:o, t:`${o} 점검항목`, on:map.includes(o)})));
    const menu = items.map((it,j) => `
        <div class="mi ${it.on?'on':''} ${kb===j?'kb':''}" role="option" aria-selected="${it.on}" data-act="pick" data-opt="${it.k}" data-idx="${i}">
          <div class="in"><span class="chk"><img src="data:image/svg+xml;base64,PHN2ZyBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjciIGhlaWdodD0iNyIgdmlld0JveD0iMCAwIDcgNyIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9Imljb24iPgo8cGF0aCBpZD0iSWNvbnMgKFN0cm9rZSkiIGQ9Ik01LjY4NzA3IDEuNTc5MzJDNS44NTc4MSAxLjQwODM3IDYuMTM0NzYgMS40MDg1OSA2LjMwNTczIDEuNTc5MzJDNi40NzY2NiAxLjc1MDA0IDYuNDc3MjggMi4wMjcgNi4zMDY1OCAyLjE5Nzk3TDMuMDg4NTYgNS40MjAyNkMzLjAwMzU3IDUuNTA1MzcgMi44ODY2NSA1LjU1MTcxIDIuNzY2NDIgNS41NDg0M0MyLjY0NjM3IDUuNTQ1MDcgMi41MzI5NiA1LjQ5MjYyIDIuNDUyODIgNS40MDMxN0wwLjY3ODA0IDMuNDE5ODlDMC41MTY5NDkgMy4yMzk4NiAwLjUzMjIxIDIuOTYzMjMgMC43MTIyMTkgMi44MDIwOUMwLjg5MjIzNiAyLjY0MTI1IDEuMTY4OTQgMi42NTY0MSAxLjMzMDAyIDIuODM2MjdMMi43OTU0NyA0LjQ3NDMzTDUuNjg3MDcgMS41NzkzMloiIGZpbGw9IiNGRkZGRkYiLz4KPC9nPgo8L3N2Zz4K" width="7" height="7" alt=""></span><span>${it.t}</span></div>
        </div>${j===0?'<img src="data:image/svg+xml;base64,PHN2ZyBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjE2MCIgaGVpZ2h0PSIxLjAwMDAxIiB2aWV3Qm94PSIwIDAgMTYwIDEuMDAwMDEiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSImIzg7RGl2aWRlciI+CjxwYXRoIGlkPSJMaW5lIChGaWxsKSIgZD0iTTE1MiAwTDE1MiAxTDggMS4wMDAwMUw4IDEuMjU4ODllLTA1TDE1MiAwWiIgZmlsbD0iI0VERjBGMyIvPgo8L2c+Cjwvc3ZnPgo=" width="160" height="1" style="width:100%;height:1px" alt="">':''}`).join('');
    return `<div class="sb">${trig}
      <div class="sb-pop" data-pop>
        <div class="head" data-act="toggleOpen" data-idx="${i}">${lock}${txt}
          <button type="button" class="clear" data-act="clear" data-idx="${i}" aria-label="초기화"><img src="data:image/svg+xml;base64,PHN2ZyBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiB2aWV3Qm94PSIwIDAgMTAgMTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSJjbGVhciI+CjxwYXRoIGlkPSJWZWN0b3IiIGQ9Ik0xMCA1QzEwIDcuNzYxNDIgNy43NjE0MiAxMCA1IDEwQzIuMjM4NTggMTAgMCA3Ljc2MTQyIDAgNUMwIDIuMjM4NTggMi4yMzg1OCAwIDUgMEM3Ljc2MTQyIDAgMTAgMi4yMzg1OCAxMCA1Wk02LjQ5MjgxIDcuMDgyMDNDNi42NTU1MyA3LjI0NDc1IDYuOTE5MzUgNy4yNDQ3NSA3LjA4MjA2IDcuMDgyMDNDNy4yNDQ3OCA2LjkxOTMxIDcuMjQ0NzggNi42NTU0OSA3LjA4MjA2IDYuNDkyNzdMNS41ODkyOSA1TDcuMDgyMDcgMy41MDcyMUM3LjI0NDc5IDMuMzQ0NSA3LjI0NDc5IDMuMDgwNjggNy4wODIwNyAyLjkxNzk2QzYuOTE5MzYgMi43NTUyNCA2LjY1NTU0IDIuNzU1MjQgNi40OTI4MiAyLjkxNzk2TDUuMDAwMDMgNC40MTA3NEwzLjUwNzI1IDIuOTE3OTZDMy4zNDQ1MyAyLjc1NTI0IDMuMDgwNzEgMi43NTUyNCAyLjkxNzk5IDIuOTE3OTZDMi43NTUyNyAzLjA4MDY4IDIuNzU1MjcgMy4zNDQ1IDIuOTE3OTkgMy41MDcyMUw0LjQxMDc4IDVMMi45MTggNi40OTI3N0MyLjc1NTI4IDYuNjU1NDkgMi43NTUyOCA2LjkxOTMxIDIuOTE4IDcuMDgyMDNDMy4wODA3MiA3LjI0NDc1IDMuMzQ0NTQgNy4yNDQ3NSAzLjUwNzI2IDcuMDgyMDNMNS4wMDAwMyA1LjU4OTI1TDYuNDkyODEgNy4wODIwM1oiIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBmaWxsPSIjQkNDMUNBIi8+CjwvZz4KPC9zdmc+Cg==" width="10" height="10" alt=""></button>
          <span class="ico10"><img src="data:image/svg+xml;base64,PHN2ZyBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjgiIGhlaWdodD0iOCIgdmlld0JveD0iMCAwIDggOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9Ikljb24vTW9uby9GaWxsZWQvQ2hldnJvbi9VcCI+CjxwYXRoIGlkPSJWZWN0b3IiIGQ9Ik00LjM3NDQxIDIuMzAwMzFMNi43NzM2NyA1LjA0MTAxQzcuMDU2NjYgNS4zNjQyOCA2LjgyNzA5IDUuODcwMzUgNi4zOTc0NSA1Ljg3MDM1SDEuNjAxMjJDMS4xNzE3IDUuODcwMzUgMC45NDIwOSA1LjM2NDUgMS4yMjQ4NiA1LjA0MTE5TDMuNjIxODQgMi4zMDA0OEMzLjgyMDk5IDIuMDcyNzcgNC4xNzUxNSAyLjA3MjY5IDQuMzc0NDEgMi4zMDAzMVoiIGZpbGw9IiM1RjY2NzUiLz4KPC9nPgo8L3N2Zz4K" width="8" height="8" alt=""></span></div>
        <div class="menu-list" role="listbox" aria-multiselectable="true">${menu}</div>
      </div></div>`;
  }

  /* ---------- 단계 기준일 DatePicker (Figma 41:751708 · 레이아웃 동일 / 하루 단위 선택 + 직접 입력) ---------- */
  const WD = ['일','월','화','수','목','금','토'];
  const pad = n => String(n).padStart(2,'0');
  const fmt = d => `${d.getFullYear()}.${pad(d.getMonth()+1)}.${pad(d.getDate())}`;
  const addDays = (d,n) => new Date(d.getFullYear(), d.getMonth(), d.getDate()+n);
  const dayKey = d => d.getFullYear()*10000 + d.getMonth()*100 + d.getDate();
  const dayDiff = (a,b) => Math.round((new Date(b.getFullYear(),b.getMonth(),b.getDate()) - new Date(a.getFullYear(),a.getMonth(),a.getDate())) / 864e5);
  /* 'YYYY.MM.DD' → Date (실재하는 날짜만) */
  function parseD(t){
    const m = /^(\d{4})\.(\d{2})\.(\d{2})$/.exec(t); if (!m) return null;
    const d = new Date(+m[1], +m[2]-1, +m[3]);
    return d.getFullYear()===+m[1] && d.getMonth()===+m[2]-1 && d.getDate()===+m[3] ? d : null;
  }
  /* 숫자만 받아 YYYY.MM.DD 로 자동 포맷 */
  function maskD(v){
    const g = v.replace(/\D/g,'').slice(0,8);
    return g.slice(0,4) + (g.length>4 ? '.'+g.slice(4,6) : '') + (g.length>6 ? '.'+g.slice(6,8) : '');
  }
  /* 초기 기준일: 시작일 = 앞 단계 종료일 다음날 */
  (() => { let d = new Date(2024,5,20); const dur = [53,30,45,60,30,30];
    st.rows.forEach((r,k) => { r.start = d; r.end = addDays(d, dur[k] ?? 30); d = addDays(r.end, 1); }); })();

  /* st.dp = {i, which:'s'|'e', s, e, txt:{s,e}, typed, y, m, pop, yp} — s/e·txt 는 확인 전 임시값 */
  const dpOn = (i,w) => st.dp && st.dp.i===i && st.dp.which===w ? 'on' : '';
  const dpVal = (r,i,w) => st.dp && st.dp.i===i ? st.dp.txt[w] : fmt(w==='s' ? r.start : r.end);
  function dpView(dp){ const d = dp[dp.which]; dp.y = d.getFullYear(); dp.m = d.getMonth(); dp.pop = null; }
  function dpOpen(i, which){
    const r = st.rows[i];
    st.dp = {i, which, s:r.start, e:r.end, txt:{s:fmt(r.start), e:fmt(r.end)}, typed:false};
    dpView(st.dp); st.dp.yp = st.dp.y - 2; st.dpScroll = true;
  }
  function dpSwitch(w){ const dp = st.dp; if (!dp || dp.which===w) return false; dp.which = w; dpView(dp); return true; }
  /* 확인: 입력값 검증 → 시작일·종료일 반영 → 이후 단계 자동 연동. 형식 오류면 원래 값으로 되돌리고 오류 표시 */
  function dpCommit(){
    const dp = st.dp; if (!dp) return;
    const bad = ['s','e'].find(w => !parseD(dp.txt[w]));
    if (bad) {
      const key = `d${bad}-${dp.i}`; st.dp = null; st.dpErr = key;
      setTimeout(() => { if (st.dpErr === key) { st.dpErr = null; render(); } }, 1600);
      return;
    }
    const r = st.rows[dp.i];
    let s = parseD(dp.txt.s), e = parseD(dp.txt.e);
    if (e < s) { if (dp.which==='s') e = s; else s = e; }   // 순서 보정
    r.start = s; r.end = e;
    for (let k = dp.i+1; k < st.rows.length; k++){   // 이후 단계: 시작일 = 앞 단계 종료 다음날 (기간 유지)
      const p = st.rows[k-1], n = st.rows[k], len = dayDiff(n.start, n.end);
      n.start = addDays(p.end, 1); n.end = addDays(n.start, Math.max(0, len));
    }
    st.flash = dp.i; st.saved = false; st.dp = null;
  }
  /* 직접 입력: 표의 입력칸 ↔ 달력 상단 필드 양방향 동기화 */
  function dpType(i, w, el){
    const t = maskD(el.value);
    if (t !== el.value) { el.value = t; el.setSelectionRange(t.length, t.length); }
    if (!st.dp || st.dp.i !== i) { dpOpen(i, w); st.dpScroll = false; }
    const dp = st.dp; dp.which = w; dp.txt[w] = t; dp.typed = true;
    document.querySelectorAll(`[data-mirror="${i}-${w}"]`).forEach(x => { if (x !== el) x.value = t; });
    const d = parseD(t);
    if (d) { dp[w] = d; dpView(dp); render(); }   // 완성된 날짜면 달력도 해당 날짜로 이동
  }
  function dpHTML(i){
    const dp = st.dp; if (!dp || dp.i!==i) return '';
    const field = (w,lb) => `<label class="dp-f ${dp.which===w?'on':''}" data-dp="field" data-which="${w}"><span class="lb">${lb}</span>
      <input type="text" class="v pfinp" data-f="p${w}-${i}" data-mirror="${i}-${w}" data-dp="field" data-which="${w}" value="${dp.txt[w]}" maxlength="10" inputmode="numeric" placeholder="YYYY.MM.DD" autocomplete="off" aria-label="${lb} (YYYY.MM.DD)"></label>`;
    const nav = (act,dir,lbl) => `<button type="button" class="dp-nav" data-dp="${act}" aria-label="${lbl}"><img class="${dir}" src="data:image/svg+xml;base64,PHN2ZyBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjgiIGhlaWdodD0iOCIgdmlld0JveD0iMCAwIDggOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9Ikljb24vTW9uby9MaW5lL1NwZWNpYWwvQ2hldnJvbiI+CjxwYXRoIGlkPSJJY29ucyAoU3Ryb2tlKSIgZD0iTTcuNTUzMjIgNS45NTMzN0M3Ljc0ODQ4IDUuNzU4MTEgNy43NDg0OCA1LjQ0MTYgNy41NTMyMiA1LjI0NjM0TDQuMzUzMDMgMi4wNDYxNEM0LjE1Nzc1IDEuODUxMDggMy44NDExOSAxLjg1MDk1IDMuNjQ2IDIuMDQ2MTRMMC40NDU4MDEgNS4yNDYzNEMwLjI1MDc5OSA1LjQ0MTU1IDAuMjUwNzk5IDUuNzU4MTYgMC40NDU4MDEgNS45NTMzN0MwLjY0MDk5OCA2LjE0ODU3IDAuOTU3NTU0IDYuMTQ4NDQgMS4xNTI4MyA1Ljk1MzM3TDMuOTk5NTEgMy4xMDY2OUw2Ljg0NjE5IDUuOTUzMzdDNy4wNDE0NSA2LjE0ODYzIDcuMzU3OTYgNi4xNDg2MyA3LjU1MzIyIDUuOTUzMzdaIiBmaWxsPSIjNUY2Njc1Ii8+CjwvZz4KPC9zdmc+Cg==" width="8" height="8" alt=""></button>`;
    const caret = `<img src="data:image/svg+xml;base64,PHN2ZyBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjgiIGhlaWdodD0iOCIgdmlld0JveD0iMCAwIDggOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9Ikljb24vTW9uby9GaWxsZWQvQ2hldnJvbi9VcCI+CjxwYXRoIGlkPSJWZWN0b3IiIGQ9Ik00LjM3NDQxIDIuMzAwMzFMNi43NzM2NyA1LjA0MTAxQzcuMDU2NjYgNS4zNjQyOCA2LjgyNzA5IDUuODcwMzUgNi4zOTc0NSA1Ljg3MDM1SDEuNjAxMjJDMS4xNzE3IDUuODcwMzUgMC45NDIwOSA1LjM2NDUgMS4yMjQ4NiA1LjA0MTE5TDMuNjIxODQgMi4zMDA0OEMzLjgyMDk5IDIuMDcyNzcgNC4xNzUxNSAyLjA3MjY5IDQuMzc0NDEgMi4zMDAzMVoiIGZpbGw9IiM1RjY2NzUiLz4KPC9nPgo8L3N2Zz4K" width="8" height="8" class="flip" alt="">`;
    const first = new Date(dp.y, dp.m, 1).getDay(), dim = new Date(dp.y, dp.m+1, 0).getDate(), selK = dayKey(dp[dp.which]);
    let cells = WD.map(w => `<span class="dp-wd">${w}</span>`).join('') + '<span class="dp-d empty"></span>'.repeat(first);
    for (let d=1; d<=dim; d++){
      const dt = new Date(dp.y, dp.m, d), wd = dt.getDay(), sel = dayKey(dt)===selK;
      cells += `<button type="button" class="dp-d ${(wd===0||wd===6)?'we':''} ${sel?'sel':''}" data-dp="day" data-d="${d}" aria-label="${dp.y}년 ${dp.m+1}월 ${d}일" ${sel?'aria-pressed="true"':''}><span>${d}</span></button>`;
    }
    let pop = '';
    if (dp.pop==='y') {
      const ys = Array.from({length:12}, (_,k) => dp.yp + k);
      pop = `<div class="dp-pop"><div class="dp-tt">${nav('yprev','l','이전 연도 목록')}<span class="t">${dp.y}년</span>${nav('ynext','r','다음 연도 목록')}</div>
        <div class="dp-pg">${ys.map(y => `<button type="button" class="dp-d big ${y===dp.y?'sel':''}" data-dp="sety" data-v="${y}"><span>${y}</span></button>`).join('')}</div></div>`;
    } else if (dp.pop==='m') {
      pop = `<div class="dp-pop"><div class="dp-tt">${nav('yprev','l','이전 연도')}<span class="t">${dp.y}년</span>${nav('ynext','r','다음 연도')}</div>
        <div class="dp-pg">${Array.from({length:12}, (_,m) => `<button type="button" class="dp-d big ${m===dp.m?'sel':''}" data-dp="setm" data-v="${m}"><span>${m+1}월</span></button>`).join('')}</div></div>`;
    }
    return `<div class="dp" data-dpbox role="dialog" aria-label="단계 기준일 선택">
      <div class="dp-body">
        <div class="dp-fields">${field('s','시작일')}<img src="data:image/svg+xml;base64,PHN2ZyBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjE0IiBoZWlnaHQ9IjE0IiB2aWV3Qm94PSIwIDAgMTQgMTQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSJpY29uIj4KPHBhdGggaWQ9IlZlY3RvciAzNDIgKFN0cm9rZSkiIGQ9Ik04LjYwNDQ1IDQuNzQ5MTNDOC44ODEyNyA0LjUwNzk0IDkuMzAxMzggNC41MzU3IDkuNTQyNjggNC44MTIzNkwxMi4wMzk1IDcuNjc4MzJDMTIuNTI2NiA4LjIzOCAxMi4xMjg4IDkuMTEyMTYgMTEuMzg2NyA5LjExMjE2SDIuNjI0NzJDMi4yNTc0NSA5LjExMjE2IDEuOTU5OTIgOC44MTI5MyAxLjk1OTkyIDguNDQ1NjZDMS45NjAzMSA4LjA3ODcyIDIuMjU3NjkgNy43ODA4NiAyLjYyNDcyIDcuNzgwODZIMTAuMzY0N0w4LjUzOTUxIDUuNjg3MzZDOC4yOTgzMSA1LjQxMDUyIDguMzI3NzQgNC45OTA0MiA4LjYwNDQ1IDQuNzQ5MTNaIiBmaWxsPSIjN0M4MzkwIi8+CjwvZz4KPC9zdmc+Cg==" width="14" height="14" alt="">${field('e','종료일')}</div>
        <div class="dp-div"></div>
        <div class="dp-cal">
          <div class="dp-tt">${nav('prev','l','이전 달')}<div class="dp-ym">
            <button type="button" class="dp-sel ${dp.pop==='y'?'on':''}" data-dp="popy">${dp.y}년${caret}</button>
            <button type="button" class="dp-sel ${dp.pop==='m'?'on':''}" data-dp="popm">${pad(dp.m+1)}월${caret}</button></div>${nav('next','r','다음 달')}</div>
          <div class="dp-grid">${cells}</div>
          ${pop}
        </div>
      </div>
      <div class="dp-act"><button type="button" class="btn dp-btn" data-dp="cancel">취소</button><button type="button" class="btn primary dp-btn" data-dp="ok">확인</button></div>
    </div>`;
  }
  function dpAction(el){
    const act = el.dataset.dp, dp = st.dp;
    if (act==='open' || act==='input'){
      const i = +el.dataset.idx, w = el.dataset.which;
      closeSB(); selectRow(i);
      if (dp && dp.i===i) { if (act==='open' && dp.which===w) st.dp = null; else dpSwitch(w); }   // 같은 행: 필드 전환 (달력 아이콘 재클릭은 닫기)
      else { if (dp && dp.typed) dpCommit(); dpOpen(i, w); }
      return;
    }
    if (!dp) return;
    if (act==='field'){ dpSwitch(el.dataset.which); }
    else if (act==='prev' || act==='next'){ const d = new Date(dp.y, dp.m + (act==='next'?1:-1), 1); dp.y = d.getFullYear(); dp.m = d.getMonth(); dp.pop = null; }
    else if (act==='popy'){ dp.pop = dp.pop==='y' ? null : 'y'; dp.yp = dp.y - 2; }
    else if (act==='popm'){ dp.pop = dp.pop==='m' ? null : 'm'; }
    else if (act==='yprev' || act==='ynext'){ const s = act==='ynext' ? 1 : -1; if (dp.pop==='y') dp.yp += 12*s; else dp.y += s; }
    else if (act==='sety'){ dp.y = +el.dataset.v; dp.pop = null; }
    else if (act==='setm'){ dp.m = +el.dataset.v; dp.pop = null; }
    else if (act==='day'){ const d = new Date(dp.y, dp.m, +el.dataset.d); dp[dp.which] = d; dp.txt[dp.which] = fmt(d); }   // 활성 필드에 하루만 지정
    else if (act==='cancel'){ st.dp = null; }
    else if (act==='ok'){ dpCommit(); }
  }
  /* 연/월 팝오버: 타이틀 하단 2px, 해당 타이틀 기준 중앙 정렬 */
  function dpPlace(){
    const box = document.querySelector('.dp');
    if (box && st.dpScroll) { st.dpScroll = false; box.scrollIntoView({block:'nearest'}); }
    const pop = document.querySelector('.dp-pop'), a = document.querySelector('.dp-sel.on');
    if (!pop || !a) return;
    const ar = a.getBoundingClientRect(), cr = pop.parentElement.getBoundingClientRect();
    pop.style.left = (ar.left + ar.width/2 - cr.left - pop.offsetWidth/2) + 'px';
    pop.style.top = (ar.bottom - cr.top + 2) + 'px';
  }

  /* ---------- 단계/기간 설정 ---------- */
  function render1() {
    if (st.viewTab !== undefined && isView()) return render1View();
    const head = `<div class="tr head"><div class="c"></div><div class="c">${cbHTML(allState(st.checked.size, st.rows.length), 'data-cb1all', false, '전체 선택')}</div><div class="c">No</div><div class="c">단계명</div><div class="c">단계 기준일</div><div class="c">점검항목 매핑</div><div class="c">공통 포함</div><div class="c">점검항목</div></div>`;
    const shS = monShown('stage');
    const body = st.rows.map((r,i) => {
      const n = countOf(r);
      const det = !!shS && !shS.applied && shS.row === r, detE = det && shS.kind === 'period';   // Monthly 감지: 노출 중인 노티의 행만 Detected 음영 + 시작일·종료일 뒤 빨간 점 (Figma 18:491505)
      return `<div class="tr ${st.sel===i?'sel':''} ${st.checked.has(r)?'chk':''} ${det?'det':''} ${st.open===i||(st.dp&&st.dp.i===i)?'open':''}" data-row="${i}">
        <div class="c" data-handle title="드래그해서 순서 변경"><span class="drag"></span></div>
        <div class="c">${cbHTML(st.checked.has(r), `data-cb1="${i}"`, false, `${r.no}행 선택`)}</div>
        <div class="c no">${st.rows.length - i}</div>
        <div class="c"><input type="text" class="inp" data-f="name-${i}" value="${esc(r.name)}" placeholder="단계명을 입력하세요" maxlength="30" aria-label="${r.no}행 단계명"></div>
        <div class="c dcell"><div class="inp dates ${st.dp&&st.dp.i===i?"active":""} ${detE?"det":""}">
          <div class="it ${dpOn(i,"s")} ${st.dpErr===`ds-${i}`?"err":""} ${detE?'det':''}"><input type="text" class="dinp" data-f="ds-${i}" data-mirror="${i}-s" data-dp="input" data-idx="${i}" data-which="s" value="${dpVal(r,i,"s")}" maxlength="10" inputmode="numeric" placeholder="YYYY.MM.DD" autocomplete="off" aria-label="${r.no}행 시작일 (YYYY.MM.DD)${detE?' · Monthly 변경 감지':''}"${detE?` style="--n:${(dpVal(r,i,'s') || 'YYYY.MM.DD').length}"`:''}>${detE?'<i class="ndot" aria-hidden="true"></i>':''}<button type="button" class="cal" data-dp="open" data-idx="${i}" data-which="s" aria-label="${r.no}행 시작일 달력"><img src="data:image/svg+xml;base64,PHN2ZyBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjgiIGhlaWdodD0iOCIgdmlld0JveD0iMCAwIDggOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9Ikljb24vTW9uby9MaW5lL0NhbGVuZGFyIj4KPHBhdGggaWQ9Imljb24gKFN0cm9rZSkiIGQ9Ik03LjEyMDEyIDMuODc5ODhIMC44Nzk4ODNWNS45MDAzOUMwLjg3OTg4MyA2LjE4NjE5IDAuODgwNTUyIDYuMzc3ODMgMC44OTI1NzggNi41MjUzOUMwLjkwNDI1NiA2LjY2ODMyIDAuOTI0NjczIDYuNzM2NzkgMC45NDcyNjYgNi43ODEyNUMxLjAwNjcxIDYuODk3OTEgMS4xMDIwOSA2Ljk5MzI5IDEuMjE4NzUgNy4wNTI3M0MxLjI2MzIxIDcuMDc1MzMgMS4zMzE2OCA3LjA5NTc0IDEuNDc0NjEgNy4xMDc0MkMxLjYyMjE3IDcuMTE5NDUgMS44MTM4MSA3LjEyMDEyIDIuMDk5NjEgNy4xMjAxMkg1LjkwMDM5QzYuMTg2MTkgNy4xMjAxMiA2LjM3NzgzIDcuMTE5NDUgNi41MjUzOSA3LjEwNzQyQzYuNjY4MzIgNy4wOTU3NCA2LjczNjc5IDcuMDc1MzMgNi43ODEyNSA3LjA1MjczQzYuODk3OTEgNi45OTMyOSA2Ljk5MzI5IDYuODk3OTEgNy4wNTI3MyA2Ljc4MTI1QzcuMDc1MzMgNi43MzY3OSA3LjA5NTc0IDYuNjY4MzIgNy4xMDc0MiA2LjUyNTM5QzcuMTE5NDUgNi4zNzc4MyA3LjEyMDEyIDYuMTg2MTggNy4xMjAxMiA1LjkwMDM5VjMuODc5ODhaTTUuMTIwMTIgMlYxLjM3OTg4SDIuODc5ODhWMkMyLjg3OTg4IDIuMjA5ODcgMi43MDk4NyAyLjM3OTg4IDIuNSAyLjM3OTg4QzIuMjkwMTMgMi4zNzk4OCAyLjEyMDEyIDIuMjA5ODcgMi4xMjAxMiAyVjEuMzc5ODhIMi4wOTk2MUMxLjgxMzgxIDEuMzc5ODggMS42MjIxNyAxLjM4MDU1IDEuNDc0NjEgMS4zOTI1OEMxLjMzMTY4IDEuNDA0MjYgMS4yNjMyMSAxLjQyNDY3IDEuMjE4NzUgMS40NDcyN0MxLjEwMjA5IDEuNTA2NzEgMS4wMDY3MSAxLjYwMjA5IDAuOTQ3MjY2IDEuNzE4NzVDMC45MjQ2NzMgMS43NjMyMSAwLjkwNDI1NiAxLjgzMTY4IDAuODkyNTc4IDEuOTc0NjFDMC44ODA1NTIgMi4xMjIxNyAwLjg3OTg4MyAyLjMxMzgxIDAuODc5ODgzIDIuNTk5NjFWMy4xMjAxMkg3LjEyMDEyVjIuNTk5NjFDNy4xMjAxMiAyLjMxMzgxIDcuMTE5NDUgMi4xMjIxNyA3LjEwNzQyIDEuOTc0NjFDNy4wOTU3NCAxLjgzMTY4IDcuMDc1MzMgMS43NjMyMSA3LjA1MjczIDEuNzE4NzVDNi45OTMyOSAxLjYwMjA5IDYuODk3OTEgMS41MDY3MSA2Ljc4MTI1IDEuNDQ3MjdDNi43MzY3OSAxLjQyNDY3IDYuNjY4MzIgMS40MDQyNiA2LjUyNTM5IDEuMzkyNThDNi4zNzc4MyAxLjM4MDU1IDYuMTg2MTkgMS4zNzk4OCA1LjkwMDM5IDEuMzc5ODhINS44Nzk4OFYyQzUuODc5ODggMi4yMDk4NyA1LjcwOTg3IDIuMzc5ODggNS41IDIuMzc5ODhDNS4yOTAxMyAyLjM3OTg4IDUuMTIwMTIgMi4yMDk4NyA1LjEyMDEyIDJaTTcuODc5ODggNS45MDAzOUM3Ljg3OTg4IDYuMTczOTcgNy44ODA0MSA2LjQwMjE2IDcuODY1MjMgNi41ODc4OUM3Ljg0OTY5IDYuNzc4MDkgNy44MTU4MSA2Ljk1NzU0IDcuNzI5NDkgNy4xMjY5NUM3LjU5NzI0IDcuMzg2MzEgNy4zODYzMSA3LjU5NzI0IDcuMTI2OTUgNy43Mjk0OUM2Ljk1NzU0IDcuODE1ODEgNi43NzgwOSA3Ljg0OTY5IDYuNTg3ODkgNy44NjUyM0M2LjQwMjE2IDcuODgwNDEgNi4xNzM5NyA3Ljg3OTg4IDUuOTAwMzkgNy44Nzk4OEgyLjA5OTYxQzEuODI2MDMgNy44Nzk4OCAxLjU5Nzg0IDcuODgwNDEgMS40MTIxMSA3Ljg2NTIzQzEuMjIxOTEgNy44NDk2OSAxLjA0MjQ2IDcuODE1ODEgMC44NzMwNDcgNy43Mjk0OUMwLjYxMzY5NSA3LjU5NzI0IDAuNDAyNzU5IDcuMzg2MzEgMC4yNzA1MDggNy4xMjY5NUMwLjE4NDE4OCA2Ljk1NzU0IDAuMTUwMzE1IDYuNzc4MDkgMC4xMzQ3NjYgNi41ODc4OUMwLjExOTU5MSA2LjQwMjE2IDAuMTIwMTE3IDYuMTczOTcgMC4xMjAxMTcgNS45MDAzOVYyLjU5OTYxQzAuMTIwMTE3IDIuMzI2MDMgMC4xMTk1OTEgMi4wOTc4NCAwLjEzNDc2NiAxLjkxMjExQzAuMTUwMzE1IDEuNzIxOTEgMC4xODQxODggMS41NDI0NiAwLjI3MDUwOCAxLjM3MzA1QzAuNDAyNzU5IDEuMTEzNjkgMC42MTM2OTQgMC45MDI3NTkgMC44NzMwNDcgMC43NzA1MDhDMS4wNDI0NiAwLjY4NDE4OCAxLjIyMTkxIDAuNjUwMzE1IDEuNDEyMTEgMC42MzQ3NjZDMS41OTc4NCAwLjYxOTU5MSAxLjgyNjAzIDAuNjIwMTE3IDIuMDk5NjEgMC42MjAxMTdIMi4xMjAxMlYwLjVDMi4xMjAxMiAwLjI5MDEzMiAyLjI5MDEzIDAuMTIwMTE3IDIuNSAwLjEyMDExN0MyLjcwOTg3IDAuMTIwMTE3IDIuODc5ODggMC4yOTAxMzIgMi44Nzk4OCAwLjVWMC42MjAxMTdINS4xMjAxMlYwLjVDNS4xMjAxMiAwLjI5MDEzMiA1LjI5MDEzIDAuMTIwMTE3IDUuNSAwLjEyMDExN0M1LjcwOTg3IDAuMTIwMTE3IDUuODc5ODggMC4yOTAxMzIgNS44Nzk4OCAwLjVWMC42MjAxMTdINS45MDAzOUM2LjE3Mzk3IDAuNjIwMTE3IDYuNDAyMTYgMC42MTk1OTEgNi41ODc4OSAwLjYzNDc2NkM2Ljc3ODA5IDAuNjUwMzE1IDYuOTU3NTQgMC42ODQxODggNy4xMjY5NSAwLjc3MDUwOEM3LjM4NjMxIDAuOTAyNzU5IDcuNTk3MjQgMS4xMTM2OSA3LjcyOTQ5IDEuMzczMDVDNy44MTU4MSAxLjU0MjQ2IDcuODQ5NjkgMS43MjE5MSA3Ljg2NTIzIDEuOTEyMTFDNy44ODA0MSAyLjA5Nzg0IDcuODc5ODggMi4zMjYwMyA3Ljg3OTg4IDIuNTk5NjFWNS45MDAzOVoiIGZpbGw9IiM1RjY2NzUiLz4KPC9nPgo8L3N2Zz4K" width="10" height="10" alt=""></button></div>
          <img src="data:image/svg+xml;base64,PHN2ZyBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjEyIiBoZWlnaHQ9IjEyIiB2aWV3Qm94PSIwIDAgMTIgMTIiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSJJY29uL0xpbmUvUGVyaW9kIj4KPHBhdGggaWQ9IlZlY3RvciAzNDIgKFN0cm9rZSkiIGQ9Ik03LjM3NTI0IDQuMDcwNjhDNy42MTI1MiAzLjg2Mzk1IDcuOTcyNjEgMy44ODc3NSA4LjE3OTQ0IDQuMTI0ODhMMTAuMzE5NiA2LjU4MTQyQzEwLjczNzEgNy4wNjExNCAxMC4zOTYxIDcuODEwNDIgOS43NjAwMSA3LjgxMDQySDIuMjQ5NzZDMS45MzQ5NSA3LjgxMDQyIDEuNjc5OTMgNy41NTM5NCAxLjY3OTkzIDcuMjM5MTRDMS42ODAyNyA2LjkyNDYyIDEuOTM1MTYgNi42NjkzMSAyLjI0OTc2IDYuNjY5MzFIOC44ODQwM0w3LjMxOTU4IDQuODc0ODhDNy4xMTI4NCA0LjYzNzU5IDcuMTM4MDYgNC4yNzc1IDcuMzc1MjQgNC4wNzA2OFoiIGZpbGw9IiM1RjY2NzUiLz4KPC9nPgo8L3N2Zz4K" width="12" height="12" alt="">
          <div class="it ${dpOn(i,"e")} ${st.dpErr===`de-${i}`?"err":""} ${detE?'det':''}"><input type="text" class="dinp" data-f="de-${i}" data-mirror="${i}-e" data-dp="input" data-idx="${i}" data-which="e" value="${dpVal(r,i,"e")}" maxlength="10" inputmode="numeric" placeholder="YYYY.MM.DD" autocomplete="off" aria-label="${r.no}행 종료일 (YYYY.MM.DD)${detE?' · Monthly 변경 감지':''}"${detE?` style="--n:${(dpVal(r,i,'e') || 'YYYY.MM.DD').length}"`:''}>${detE?'<i class="ndot" aria-hidden="true"></i>':''}<button type="button" class="cal" data-dp="open" data-idx="${i}" data-which="e" aria-label="${r.no}행 종료일 달력"><img src="data:image/svg+xml;base64,PHN2ZyBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjgiIGhlaWdodD0iOCIgdmlld0JveD0iMCAwIDggOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9Ikljb24vTW9uby9MaW5lL0NhbGVuZGFyIj4KPHBhdGggaWQ9Imljb24gKFN0cm9rZSkiIGQ9Ik03LjEyMDEyIDMuODc5ODhIMC44Nzk4ODNWNS45MDAzOUMwLjg3OTg4MyA2LjE4NjE5IDAuODgwNTUyIDYuMzc3ODMgMC44OTI1NzggNi41MjUzOUMwLjkwNDI1NiA2LjY2ODMyIDAuOTI0NjczIDYuNzM2NzkgMC45NDcyNjYgNi43ODEyNUMxLjAwNjcxIDYuODk3OTEgMS4xMDIwOSA2Ljk5MzI5IDEuMjE4NzUgNy4wNTI3M0MxLjI2MzIxIDcuMDc1MzMgMS4zMzE2OCA3LjA5NTc0IDEuNDc0NjEgNy4xMDc0MkMxLjYyMjE3IDcuMTE5NDUgMS44MTM4MSA3LjEyMDEyIDIuMDk5NjEgNy4xMjAxMkg1LjkwMDM5QzYuMTg2MTkgNy4xMjAxMiA2LjM3NzgzIDcuMTE5NDUgNi41MjUzOSA3LjEwNzQyQzYuNjY4MzIgNy4wOTU3NCA2LjczNjc5IDcuMDc1MzMgNi43ODEyNSA3LjA1MjczQzYuODk3OTEgNi45OTMyOSA2Ljk5MzI5IDYuODk3OTEgNy4wNTI3MyA2Ljc4MTI1QzcuMDc1MzMgNi43MzY3OSA3LjA5NTc0IDYuNjY4MzIgNy4xMDc0MiA2LjUyNTM5QzcuMTE5NDUgNi4zNzc4MyA3LjEyMDEyIDYuMTg2MTggNy4xMjAxMiA1LjkwMDM5VjMuODc5ODhaTTUuMTIwMTIgMlYxLjM3OTg4SDIuODc5ODhWMkMyLjg3OTg4IDIuMjA5ODcgMi43MDk4NyAyLjM3OTg4IDIuNSAyLjM3OTg4QzIuMjkwMTMgMi4zNzk4OCAyLjEyMDEyIDIuMjA5ODcgMi4xMjAxMiAyVjEuMzc5ODhIMi4wOTk2MUMxLjgxMzgxIDEuMzc5ODggMS42MjIxNyAxLjM4MDU1IDEuNDc0NjEgMS4zOTI1OEMxLjMzMTY4IDEuNDA0MjYgMS4yNjMyMSAxLjQyNDY3IDEuMjE4NzUgMS40NDcyN0MxLjEwMjA5IDEuNTA2NzEgMS4wMDY3MSAxLjYwMjA5IDAuOTQ3MjY2IDEuNzE4NzVDMC45MjQ2NzMgMS43NjMyMSAwLjkwNDI1NiAxLjgzMTY4IDAuODkyNTc4IDEuOTc0NjFDMC44ODA1NTIgMi4xMjIxNyAwLjg3OTg4MyAyLjMxMzgxIDAuODc5ODgzIDIuNTk5NjFWMy4xMjAxMkg3LjEyMDEyVjIuNTk5NjFDNy4xMjAxMiAyLjMxMzgxIDcuMTE5NDUgMi4xMjIxNyA3LjEwNzQyIDEuOTc0NjFDNy4wOTU3NCAxLjgzMTY4IDcuMDc1MzMgMS43NjMyMSA3LjA1MjczIDEuNzE4NzVDNi45OTMyOSAxLjYwMjA5IDYuODk3OTEgMS41MDY3MSA2Ljc4MTI1IDEuNDQ3MjdDNi43MzY3OSAxLjQyNDY3IDYuNjY4MzIgMS40MDQyNiA2LjUyNTM5IDEuMzkyNThDNi4zNzc4MyAxLjM4MDU1IDYuMTg2MTkgMS4zNzk4OCA1LjkwMDM5IDEuMzc5ODhINS44Nzk4OFYyQzUuODc5ODggMi4yMDk4NyA1LjcwOTg3IDIuMzc5ODggNS41IDIuMzc5ODhDNS4yOTAxMyAyLjM3OTg4IDUuMTIwMTIgMi4yMDk4NyA1LjEyMDEyIDJaTTcuODc5ODggNS45MDAzOUM3Ljg3OTg4IDYuMTczOTcgNy44ODA0MSA2LjQwMjE2IDcuODY1MjMgNi41ODc4OUM3Ljg0OTY5IDYuNzc4MDkgNy44MTU4MSA2Ljk1NzU0IDcuNzI5NDkgNy4xMjY5NUM3LjU5NzI0IDcuMzg2MzEgNy4zODYzMSA3LjU5NzI0IDcuMTI2OTUgNy43Mjk0OUM2Ljk1NzU0IDcuODE1ODEgNi43NzgwOSA3Ljg0OTY5IDYuNTg3ODkgNy44NjUyM0M2LjQwMjE2IDcuODgwNDEgNi4xNzM5NyA3Ljg3OTg4IDUuOTAwMzkgNy44Nzk4OEgyLjA5OTYxQzEuODI2MDMgNy44Nzk4OCAxLjU5Nzg0IDcuODgwNDEgMS40MTIxMSA3Ljg2NTIzQzEuMjIxOTEgNy44NDk2OSAxLjA0MjQ2IDcuODE1ODEgMC44NzMwNDcgNy43Mjk0OUMwLjYxMzY5NSA3LjU5NzI0IDAuNDAyNzU5IDcuMzg2MzEgMC4yNzA1MDggNy4xMjY5NUMwLjE4NDE4OCA2Ljk1NzU0IDAuMTUwMzE1IDYuNzc4MDkgMC4xMzQ3NjYgNi41ODc4OUMwLjExOTU5MSA2LjQwMjE2IDAuMTIwMTE3IDYuMTczOTcgMC4xMjAxMTcgNS45MDAzOVYyLjU5OTYxQzAuMTIwMTE3IDIuMzI2MDMgMC4xMTk1OTEgMi4wOTc4NCAwLjEzNDc2NiAxLjkxMjExQzAuMTUwMzE1IDEuNzIxOTEgMC4xODQxODggMS41NDI0NiAwLjI3MDUwOCAxLjM3MzA1QzAuNDAyNzU5IDEuMTEzNjkgMC42MTM2OTQgMC45MDI3NTkgMC44NzMwNDcgMC43NzA1MDhDMS4wNDI0NiAwLjY4NDE4OCAxLjIyMTkxIDAuNjUwMzE1IDEuNDEyMTEgMC42MzQ3NjZDMS41OTc4NCAwLjYxOTU5MSAxLjgyNjAzIDAuNjIwMTE3IDIuMDk5NjEgMC42MjAxMTdIMi4xMjAxMlYwLjVDMi4xMjAxMiAwLjI5MDEzMiAyLjI5MDEzIDAuMTIwMTE3IDIuNSAwLjEyMDExN0MyLjcwOTg3IDAuMTIwMTE3IDIuODc5ODggMC4yOTAxMzIgMi44Nzk4OCAwLjVWMC42MjAxMTdINS4xMjAxMlYwLjVDNS4xMjAxMiAwLjI5MDEzMiA1LjI5MDEzIDAuMTIwMTE3IDUuNSAwLjEyMDExN0M1LjcwOTg3IDAuMTIwMTE3IDUuODc5ODggMC4yOTAxMzIgNS44Nzk4OCAwLjVWMC42MjAxMTdINS45MDAzOUM2LjE3Mzk3IDAuNjIwMTE3IDYuNDAyMTYgMC42MTk1OTEgNi41ODc4OSAwLjYzNDc2NkM2Ljc3ODA5IDAuNjUwMzE1IDYuOTU3NTQgMC42ODQxODggNy4xMjY5NSAwLjc3MDUwOEM3LjM4NjMxIDAuOTAyNzU5IDcuNTk3MjQgMS4xMTM2OSA3LjcyOTQ5IDEuMzczMDVDNy44MTU4MSAxLjU0MjQ2IDcuODQ5NjkgMS43MjE5MSA3Ljg2NTIzIDEuOTEyMTFDNy44ODA0MSAyLjA5Nzg0IDcuODc5ODggMi4zMjYwMyA3Ljg3OTg4IDIuNTk5NjFWNS45MDAzOVoiIGZpbGw9IiM1RjY2NzUiLz4KPC9nPgo8L3N2Zz4K" width="10" height="10" alt=""></button></div></div>${dpHTML(i)}</div>
        <div class="c">${sbHTML(r.map, i, st.open===i, st.open===i?st.kb:-1)}</div>
        <div class="c"><button type="button" class="toggle ${r.common?'on':''}" data-act="common" data-idx="${i}" aria-pressed="${r.common}" aria-label="공통 포함"><i></i></button></div>
        <div class="c count ${n.on?'':'zero'} ${st.flash===i?'flash':''}" title="포함 점검항목 / 매핑된 전체 점검항목"><span><b>${n.on}</b>/${n.total}개</span></div>
      </div>`;
    }).join('');
    $('#tbl').innerHTML = head + body;
    st.flash = null;
    applyView();
  }

  /* ---------- 단계/기간 설정 View 모드 ----------
     확정 탭 → 항상 View. 설정중 탭 → 편집 가능하지만, [저장] 후 설정 확정까지 완료하면 잠금(View만 가능). */
  /* 편집 그룹: ① 단계/기간 설정 + 단계별 점검항목 설정 (연동: st.locked) ② 주요 일정 관리 (별개: ms.locked)
     설정중/확정 탭은 ①에만 적용 · ②는 자체 [저장]→View / [편집]→Edit */
  st.viewTab = 'edit'; st.locked = false;   // ms.locked 는 주요 일정 관리 저장 시 설정 (ms 는 아래에서 선언)
  const isView = () => st.viewTab === 'fixed' || st.locked;
  const isViewMs = () => !!ms.locked;   // 주요 일정 관리: 단계 영역(설정중/확정 탭)과 분리된 자체 View/Edit
  const lockIn = el => { if (!el) return;
    el.querySelectorAll('input,textarea,button').forEach(x => x.disabled = true);
    el.querySelectorAll('[tabindex]').forEach(x => { x.tabIndex = -1; x.setAttribute('aria-disabled','true'); });
    el.querySelectorAll('[draggable="true"]').forEach(x => x.draggable = false); };
  function applyView(){
    const v = isView(), vm = isViewMs(), c1 = $('#tbl').closest('.card'), c2 = $('#tbl2').closest('.card'), m = $('#ms');
    c1.classList.toggle('view', v);
    [[c1,v],[c2,v],[m,vm]].forEach(([el,on]) => {
      el.classList.toggle('pm-view', on); el.classList.toggle('can-edit', on);   // 확정(View) → 세 영역 모두 [편집] 노출
      el.querySelectorAll('.btnset .btn:not(#histBtn):not(.vedit)').forEach(b => b.disabled = on);
    });
    [['#tabEditing','edit'],['#tabFixed','fixed']].forEach(([id,k]) => { const t = $(id); t.classList.toggle('on', st.viewTab===k); t.setAttribute('aria-selected', st.viewTab===k); });
    const fx = st.viewTab === 'fixed', pb = $('#ptypeBtn');   // 확정: 프로젝트 유형 SelectBox 유지 · 선택 가능
    pb.disabled = false;   // 확정 탭에서도 유형 선택 가능
    $('#ptype').classList.toggle('ro', fx); $('#ptypeRo').textContent = $('#ptypeTx').textContent.trim();
    if (typeof monPaint === 'function') monPaint();
    if (v) { lockIn($('#tbl')); lockIn($('#tbl2')); }
    if (vm) lockIn($('#ms .mtbl'));
  }
  /* View 모드에서는 표 조작(클릭·드래그·키 입력) 차단 */
  ['click','pointerdown','mousedown','keydown','dblclick'].forEach(ev => $('#tbl').addEventListener(ev, e => {
    if (!isView()) return;
    if (ev === 'keydown' && e.key === 'Tab') return;
    e.stopPropagation(); e.preventDefault();
  }, true));
  /* 단계별 점검항목: 그룹 접기/펼치기만 허용 · 주요 일정 관리: 아코디언·Baseline/Open 탭만 허용 */
  const viewBlock = (root, allow, on) => ['click','pointerdown','mousedown','keydown','dblclick','dragstart','input'].forEach(ev => $(root).addEventListener(ev, e => {
    if (!on() || allow(e.target)) return;
    if (ev === 'keydown' && e.key === 'Tab') return;
    e.stopPropagation(); e.preventDefault();
  }, true));
  viewBlock('#tbl2', t => !!t.closest('[data-grp]'), isView);
  viewBlock('#ms', t => !t.closest('.mtbl, [data-mact]'), isViewMs);
  /* View: 입력 컴포넌트 대신 single-line 텍스트 셀 */
  function render1View(){
    const head = `<div class="tr v head"><div class="c">No</div><div class="c">단계명</div><div class="c">단계 기준일</div><div class="c">점검항목 매핑</div><div class="c">공통 포함</div><div class="c">점검항목</div></div>`;
    const shS = monShown('stage');
    const body = st.rows.map((r,i) => {
      const n = countOf(r), d = r.start || r.end ? `${r.start ? fmt(r.start) : '-'} ~ ${r.end ? fmt(r.end) : '-'}` : '-';
      const det = !!shS && !shS.applied && shS.row === r;
      return `<div class="tr v ${det?'det':''}" data-row="${i}">
        <div class="c"><span class="vt">${st.rows.length - i}</span></div>
        <div class="c"><span class="vt l ${r.name?'':'none'}" title="${esc(r.name)}">${r.name ? esc(r.name) : '-'}</span></div>
        <div class="c"><span class="vt ${d==='-'?'none':''}">${d}</span></div>
        <div class="c"><span class="vt ${r.map.length?'':'none'}" title="${esc(label(r.map))}">${esc(label(r.map))}</span></div>
        <div class="c"><button type="button" class="toggle ${r.common?'on':''}" aria-pressed="${r.common}" aria-label="공통 포함" disabled><i></i></button></div>
        <div class="c count ${n.on?'':'zero'}"><span><b>${n.on}</b>/${n.total}개</span></div>
      </div>`;
    }).join('');
    $('#tbl').innerHTML = head + body;
    st.flash = null;
    applyView();
  }
  /* 프로젝트 유형 변경 → 단계/기간 · 단계별 점검항목 탭을 해당 유형 단계로 교체 (유형별 편집 내용은 유지) */
  const typeStash = {};
  let curType = st.ptype = $('#ptypeTx').textContent.trim();
  function buildRows(t){
    const rows = TYPE_STAGES[t].map(([n,m],k) => mkRow(k+1, n, m));
    let d = new Date(2024,5,20); const dur = [53,30,45,60,30,30];
    rows.forEach((r,k) => { r.chk2 = new Set(); r.start = d; r.end = addDays(d, dur[k] ?? 30); d = addDays(r.end, 1); });
    return rows;
  }
  document.addEventListener('ptypechange', e => {
    const t = e.detail.type; if (t === curType || !TYPE_STAGES[t]) return;
    setMaster(t);   // 유형별 실제 점검항목으로 교체
    typeStash[curType] = {rows: st.rows, base: histBase};
    const sv = typeStash[t];
    st.rows = sv ? sv.rows : buildRows(t);
    histBase = sv ? sv.base : histSnap();   // 새 유형은 현재 상태를 기준(저장본)으로 시작
    curType = t; st.ptype = t;
    closeSB(); st.dp = null; st.checked.clear(); st.asOpen = null; st.sel = 0; st.tab = 0;
    render(); msRender();
    toast('ok', `${t} (${st.rows.map(r => r.name).join(', ')})으로 변경되었습니다.`);
  });
  /* 저장 완료 → 설정중 탭 View 모드 ([편집] 노출) */
  function enterSavedView(grp){ return saveDone(grp || 'period'); }   // 저장 → 확정 (아래 saveDone)
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-vedit]'); if (!b) return;
    e.stopPropagation(); if (b.closest('#ms')) enterEditMs(); else enterEdit();   // 주요 일정 관리 [편집] → 해당 영역만 / 단계 영역 [편집] → 단계/기간·단계별 점검항목 함께
  }, true);
  /* ---------- 행 추가 · 행 삭제 (편집 모드) ---------- */
  /* 단계/기간 설정: 마지막 단계 다음에 빈 단계 추가 (커스텀 단계 → 공통 포함 기본 제외) · 체크한 행 삭제 */
  $('#rowAdd1').addEventListener('click', e => {
    e.stopPropagation(); if (isView()) return;
    closeSB(); st.dp = null;
    const last = st.rows[st.rows.length-1], start = last && last.end ? addDays(last.end, 1) : new Date();
    const r = mkRow(st.rows.length + 1, '', []); r.common = false; r.chk2 = new Set(); r.start = start; r.end = addDays(start, 30);
    st.rows.push(r); st.sel = st.rows.length - 1; st.flash = st.sel; st.saved = false;
    render();
    const n = $(`#tbl [data-f="name-${st.sel}"]`); if (n) n.focus();
  });
  $('#rowDel1').addEventListener('click', e => {
    e.stopPropagation(); if (isView()) return;
    const del = st.rows.filter(r => st.checked.has(r));
    if (!del.length) { toast('warn', '삭제할 행을 선택해주세요.'); return; }
    closeSB(); st.dp = null;
    const tabRow = st.rows[st.tab], selRow = st.rows[st.sel];
    st.rows = st.rows.filter(r => !st.checked.has(r));
    st.rows.forEach((r,i) => r.no = i + 1);   // 순서 재번호
    st.checked.clear();
    st.tab = st.tab === 'um' ? 'um' : (st.rows.indexOf(tabRow) >= 0 ? st.rows.indexOf(tabRow) : null);
    st.sel = Math.max(0, st.rows.indexOf(selRow));
    st.saved = false;
    render();
    toast('ok', `${del.length}개 행이 삭제되었습니다.`);
  });
  /* 단계별 점검항목 설정: '직접 추가' 항목 추가 · 체크한 직접 추가 항목 삭제 (표준 항목은 삭제 불가 → 점검 포함 토글로 제외) */
  $('#rowAdd2').addEventListener('click', e => {
    e.stopPropagation(); if (isView()) return;
    closeSB(); st.asOpen = null;
    added.push({area:'', kpi:'', guide:'', when:'', on:true});
    closed.delete('add'); st.saved = false;
    if (st.tab === 'um') st.tab = null;   // 미매핑 탭(조회 전용)에서는 첫 단계 탭으로 이동
    render();
    const n = $(`#tbl2 [data-f="add-kpi-${added.length-1}"]`);
    if (n && !n.disabled) n.focus();
    else toast('warn', '공통 포함이 꺼진 단계에서는 직접 추가 항목이 비활성으로 표시됩니다.');
  });
  $('#rowDel2').addEventListener('click', e => {
    e.stopPropagation(); if (isView()) return;
    const r = st.rows[st.tab];
    const keys = r ? [...r.chk2] : [];
    const addIdx = keys.filter(k => k.startsWith('add-')).map(k => +k.slice(4)), std = keys.length - addIdx.length;
    if (!addIdx.length) { toast('warn', std ? '표준 항목은 삭제할 수 없습니다. 점검 포함을 꺼서 제외해주세요.' : '삭제할 행을 선택해주세요.'); return; }
    closeSB(); st.asOpen = null;
    const gone = new Set(addIdx), remap = new Map(); let k = 0;
    added.forEach((_,i) => { if (!gone.has(i)) remap.set(i, k++); });
    for (let i = added.length - 1; i >= 0; i--) if (gone.has(i)) added.splice(i, 1);
    /* add-{index} 키(점검 포함 off · 체크) 재매핑 — 모든 단계 · 다른 프로젝트 유형 보관분 포함 */
    const fix = set => { const out = [...set].flatMap(x => { if (!x.startsWith('add-')) return [x]; const n = remap.get(+x.slice(4)); return n === undefined ? [] : [`add-${n}`]; }); set.clear(); out.forEach(x => set.add(x)); };
    const all = [...st.rows, ...Object.values(typeStash).flatMap(v => v.rows)];
    all.forEach(row => { fix(row.off); if (row.chk2) fix(row.chk2); });
    st.flash = st.tab; st.saved = false;
    render();
    toast('ok', `직접 추가 항목 ${addIdx.length}개가 삭제되었습니다.` + (std ? ` (표준 항목 ${std}개는 삭제되지 않았습니다)` : ''));
  });
  function setViewTab(k){
    st.viewTab = k; closeSB(); st.dp = null; st.checked.clear(); st.asOpen = null;
    if (isView()) st.rows.forEach(r => r.chk2 && r.chk2.clear());
    if (isViewMs()) { ms.dp = null; Object.values(ms.checked).forEach(c => c.clear()); }
    msRender();
    render();
  }
  /* 상태 탭: 설정중 = 편집 모드 진입(전체), 확정 = 각 영역 [저장] 시에만 전환 */
  const tabGo = k => { if (k === 'edit') enterEdit(); else if (st.viewTab !== 'fixed') setViewTab('fixed'); };   // 설정중 ↔ 확정 탭 자유 전환
  [['#tabEditing','edit'],['#tabFixed','fixed']].forEach(([id,k]) => {
    $(id).addEventListener('click', e => { e.stopPropagation(); tabGo(k); });
    $(id).addEventListener('keydown', e => { if (e.key==='Enter'||e.key===' ') { e.preventDefault(); e.stopPropagation(); tabGo(k); } });
  });

  /* ---------- 직접 추가 항목 > 영역 SelectBox (Figma 설계서 4950:179685) ---------- */
  const AREA_OPTS = ['각 단계 초','상시','각 단계 말','분석 초','분석 상시','분석 말','설계 초','설계 상시','설계 말','개발 초','개발 상시','개발 말','테스트 초','테스트 상시','테스트 말'];
  st.asOpen = null; st.asKb = -1;   // 열린 영역 SelectBox (직접 추가 행 index) / 키보드 포커스 항목
  function areaSelHTML(a, ai, dis){
    const open = st.asOpen===ai && !dis;
    const val = a.area ? esc(a.area) : '선택';
    const trig = `<button type="button" class="as-trig ${a.area?'':'ph'}" data-as="${ai}" title="${a.area?esc(a.area):''}" aria-haspopup="listbox" aria-expanded="${open}" aria-label="영역 선택" ${dis?'disabled':''}>
        <span class="tx">${val}</span><span class="ico10"><img src="data:image/svg+xml;base64,PHN2ZyBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjgiIGhlaWdodD0iOCIgdmlld0JveD0iMCAwIDggOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9Ikljb24vTW9uby9GaWxsZWQvQ2hldnJvbi9VcCI+CjxwYXRoIGlkPSJWZWN0b3IiIGQ9Ik00LjM3NDQxIDIuMzAwMzFMNi43NzM2NyA1LjA0MTAxQzcuMDU2NjYgNS4zNjQyOCA2LjgyNzA5IDUuODcwMzUgNi4zOTc0NSA1Ljg3MDM1SDEuNjAxMjJDMS4xNzE3IDUuODcwMzUgMC45NDIwOSA1LjM2NDUgMS4yMjQ4NiA1LjA0MTE5TDMuNjIxODQgMi4zMDA0OEMzLjgyMDk5IDIuMDcyNzcgNC4xNzUxNSAyLjA3MjY5IDQuMzc0NDEgMi4zMDAzMVoiIGZpbGw9IiM1RjY2NzUiLz4KPC9nPgo8L3N2Zz4K" width="8" height="8" class="flip" alt=""></span></button>`;
    if (!open) return `<div class="as">${trig}</div>`;
    const items = AREA_OPTS.map((o,k) => `<div class="as-mi ${a.area===o?'on':''} ${st.asKb===k?'kb':''}" role="option" aria-selected="${a.area===o}" data-asv="${k}" data-ai="${ai}"><span>${o}</span></div>`).join('');
    return `<div class="as">${trig}
      <div class="as-pop" data-aspop>
        <div class="as-head ${a.area?'':'ph'}" data-as="${ai}"><span class="tx">${val}</span><span class="ico10"><img src="data:image/svg+xml;base64,PHN2ZyBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjgiIGhlaWdodD0iOCIgdmlld0JveD0iMCAwIDggOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9Ikljb24vTW9uby9GaWxsZWQvQ2hldnJvbi9VcCI+CjxwYXRoIGlkPSJWZWN0b3IiIGQ9Ik00LjM3NDQxIDIuMzAwMzFMNi43NzM2NyA1LjA0MTAxQzcuMDU2NjYgNS4zNjQyOCA2LjgyNzA5IDUuODcwMzUgNi4zOTc0NSA1Ljg3MDM1SDEuNjAxMjJDMS4xNzE3IDUuODcwMzUgMC45NDIwOSA1LjM2NDUgMS4yMjQ4NiA1LjA0MTE5TDMuNjIxODQgMi4zMDA0OEMzLjgyMDk5IDIuMDcyNzcgNC4xNzUxNSAyLjA3MjY5IDQuMzc0NDEgMi4zMDAzMVoiIGZpbGw9IiM1RjY2NzUiLz4KPC9nPgo8L3N2Zz4K" width="8" height="8" alt=""></span></div>
        <div class="as-mwrap"><div class="as-menu" role="listbox" aria-label="영역">${items}</div><div class="as-bar" aria-hidden="true"><i></i></div></div>
      </div></div>`;
  }
  /* 오버레이 스크롤바 위치·길이 갱신 (Figma Scroll: 우측 4px, 폭 2px) */
  function asBar(m){
    const bar = m.parentElement.querySelector('.as-bar'), th = bar && bar.firstElementChild; if (!th) return;
    const over = m.scrollHeight - m.clientHeight;
    bar.style.display = over > 0 ? '' : 'none'; if (over <= 0) return;
    const track = bar.clientHeight, h = Math.max(16, Math.round(track * m.clientHeight / m.scrollHeight));
    th.style.height = h + 'px';
    th.style.transform = `translateY(${Math.round((track - h) * m.scrollTop / over)}px)`;
  }
  document.addEventListener('scroll', e => { if (e.target.classList && e.target.classList.contains('as-menu')) asBar(e.target); }, true);
  /* 열릴 때 선택된(또는 키보드 포커스) 항목이 보이도록 스크롤 */
  function asPlace(){
    const m = document.querySelector('.as-menu'); if (!m) return;
    const t = m.querySelector('.as-mi.kb') || m.querySelector('.as-mi.on');
    if (t && t.offsetTop < m.scrollTop) m.scrollTop = t.offsetTop - 4;
    else if (t && t.offsetTop + t.offsetHeight > m.scrollTop + m.clientHeight) m.scrollTop = t.offsetTop + t.offsetHeight - m.clientHeight + 4;
    asBar(m);
  }

  /* ---------- 단계별 점검항목 설정 ---------- */
  const added = [
    {area:'범위', kpi:'착수 전 주요사항(R&R·과업범위·Freezing)을 고객과 합의하였는가', guide:`- ${G1}\n- ${G1} ${G1}`, when:'상시', on:true},
    {area:'범위', kpi:'착수 전 주요사항(R&R·과업범위·Freezing)을 고객과 합의하였는가', guide:'', when:'상시', on:true},
    {area:'', kpi:'', guide:'', when:'', on:true},
  ];
  const closed = new Set();
  const addOn = (r,ai) => r ? !r.off.has(`add-${ai}`) : true;
  /* 단계별 점검항목에서 체크 가능한(펼쳐져 있고 disabled 아닌) 항목 키 */
  function selectableKeys(r){
    if (!r) return [];
    const keys = [];
    if (r.common && !closed.has('add')) added.forEach((_,i)=>keys.push(`add-${i}`));
    ordered(r.map).forEach(k => { if (!closed.has(k)) MASTER[k].forEach((_,i)=>keys.push(`${k}-${i}`)); });
    if (r.common && !closed.has('공통')) MASTER['공통'].forEach((_,i)=>keys.push(`공통-${i}`));
    return keys.filter(k => !r.off.has(k));   // 점검 포함 Off 행은 체크박스 Disabled (Figma 18:492084) → 전체 선택 대상 제외
  }

  const unmappedStages = () => OPTIONS.filter(o => !st.rows.some(r => r.map.includes(o)));   // OS 사업: 표준 단계 미사용 → 미매핑 탭 미노출

  function tabHTML(r,i){
    const on = st.tab===i ? 'on' : '';
    if (r.map.length === 1 && r.map[0] === r.name) return `<span class="${on}" data-tab="${i}"><span class="nm">${esc(r.name)}</span></span>`;
    if (r.map.length) return `<span class="${on}" data-tab="${i}"><span class="nm">${esc(r.name)}</span><svg class="arw" width="8" height="8" viewBox="0 0 8 8" fill="none" role="img" aria-label="←"><path d="M5.2168 1.7168C5.37301 1.56059 5.62699 1.56059 5.7832 1.7168L7.7832 3.7168C7.93941 3.87301 7.93941 4.12699 7.7832 4.2832L5.7832 6.2832C5.62699 6.43941 5.37301 6.43941 5.2168 6.2832C5.06059 6.12699 5.06059 5.87301 5.2168 5.7168L6.5332 4.40039L0.5 4.40039C0.279086 4.40039 0.0996096 4.22091 0.0996095 4C0.0996095 3.77909 0.279086 3.59961 0.5 3.59961L6.5332 3.59961L5.2168 2.2832C5.06059 2.12699 5.06059 1.87301 5.2168 1.7168Z" fill="currentColor"/></svg><span class="mp">${label(r.map)}</span></span>`;
    const sub = r.common ? '공통만' : '점검항목 없음';
    return `<span class="${on}" data-tab="${i}"><span class="nm">${esc(r.name)} ·</span><span class="mp">${sub}</span></span>`;
  }

  function render2(){
    const V = st.viewTab !== undefined && isView();
    const named = st.rows.map((r,i)=>[r,i]).filter(([r])=>r.name);
    /* 미매핑: 어느 단계(행)의 '점검항목 매핑'에도 선택되지 않은 표준 단계 */
    const um = unmappedStages();
    const umCnt = um.reduce((s,k)=>s+MASTER[k].length, 0);
    if (st.tab==='um' && !um.length) st.tab = null;
    if (st.tab!=='um' && !named.some(([,i])=>i===st.tab)) st.tab = named.length ? named[0][1] : null;
    const umTab = um.length ? `<span class="um ${st.tab==='um'?'on':''}" data-tab="um" title="미매핑 표준 단계: ${um.join(', ')}"><img src="data:image/svg+xml;base64,PHN2ZyBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiB2aWV3Qm94PSIwIDAgMTAgMTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSJzdWZmaXgtaWNvbiIgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzBfMTApIj4KPHBhdGggaWQ9IlZlY3RvciIgZD0iTTkuODUyMjcgNy40MTkzMUw2LjE4ODUxIDEuMDg2ODdDNS44MjY2NSAwLjQ1MzYyOCA0Ljk2NzI1IDAuMjI3NDcgNC4zMzQwMSAwLjU4OTMyNEM0LjEwNzg1IDAuNzI1MDE5IDMuOTI2OTIgMC45MDU5NDUgMy44MzY0NiAxLjA4Njg3TDAuMTcyNjkzIDcuNDE5MzFDLTAuMTg5MTYxIDguMDUyNTUgMC4wMzY5OTc5IDguOTExOTUgMC42NzAyNDEgOS4yNzM4MUMwLjg5NjQgOS40MDk1IDEuMTIyNTYgOS40NTQ3MyAxLjM0ODcyIDkuNDU0NzNIOC42MzEwMkM5LjM5OTk2IDkuNDU0NzMgOS45ODc5NyA4LjgyMTQ5IDkuOTg3OTcgOC4wOTc3OEMxMC4wMzMyIDcuODI2MzkgOS45NDI3NCA3LjYwMDIzIDkuODUyMjcgNy40MTkzMVpNNS4wMTI0OCA3LjY0NTQ3QzQuNzQxMDkgNy42NDU0NyA0LjU2MDE3IDcuNDY0NTQgNC41NjAxNyA3LjE5MzE1QzQuNTYwMTcgNi45MjE3NiA0Ljc0MTA5IDYuNzQwODMgNS4wMTI0OCA2Ljc0MDgzQzUuMjgzODcgNi43NDA4MyA1LjQ2NDggNi45MjE3NiA1LjQ2NDggNy4xOTMxNUM1LjQ2NDggNy40NjQ1NCA1LjI4Mzg3IDcuNjQ1NDcgNS4wMTI0OCA3LjY0NTQ3Wk01LjQ2NDggNS4zODM4OEM1LjQ2NDggNS42NTUyNyA1LjI4Mzg3IDUuODM2MiA1LjAxMjQ4IDUuODM2MkM0Ljc0MTA5IDUuODM2MiA0LjU2MDE3IDUuNjU1MjcgNC41NjAxNyA1LjM4Mzg4VjMuNTc0NjFDNC41NjAxNyAzLjMwMzIyIDQuNzQxMDkgMy4xMjIzIDUuMDEyNDggMy4xMjIzQzUuMjgzODcgMy4xMjIzIDUuNDY0OCAzLjMwMzIyIDUuNDY0OCAzLjU3NDYxVjUuMzgzODhaIiBmaWxsPSIjRkY3MzAwIi8+CjxnIGlkPSJWZWN0b3JfMiI+CjxwYXRoIGQ9Ik00LjU1OTk0IDcuMTkzMUM0LjU1OTk0IDcuNDY0NDkgNC43NDA4NiA3LjY0NTQyIDUuMDEyMjUgNy42NDU0MkM1LjI4MzY0IDcuNjQ1NDIgNS40NjQ1NyA3LjQ2NDQ5IDUuNDY0NTcgNy4xOTMxQzUuNDY0NTcgNi45MjE3MSA1LjI4MzY0IDYuNzQwNzkgNS4wMTIyNSA2Ljc0MDc5QzQuNzQwODYgNi43NDA3OSA0LjU1OTk0IDYuOTIxNzEgNC41NTk5NCA3LjE5MzFaIiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBkPSJNNS4wMTIyNSA1LjgzNjE1QzUuMjgzNjQgNS44MzYxNSA1LjQ2NDU3IDUuNjU1MjMgNS40NjQ1NyA1LjM4Mzg0VjMuNTc0NTdDNS40NjQ1NyAzLjMwMzE4IDUuMjgzNjQgMy4xMjIyNSA1LjAxMjI1IDMuMTIyMjVDNC43NDA4NiAzLjEyMjI1IDQuNTU5OTQgMy4zMDMxOCA0LjU1OTk0IDMuNTc0NTdWNS4zODM4NEM0LjU1OTk0IDUuNjU1MjMgNC43NDA4NiA1LjgzNjE1IDUuMDEyMjUgNS44MzYxNVoiIGZpbGw9IndoaXRlIi8+CjwvZz4KPC9nPgo8ZGVmcz4KPGNsaXBQYXRoIGlkPSJjbGlwMF8wXzEwIj4KPHJlY3Qgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBmaWxsPSJ3aGl0ZSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPgo=" width="10" height="10" alt="">미매핑 <b>${umCnt}</b></span>` : '';
    $('#stageTabs').innerHTML = (named.length ? named.map(([r,i])=>tabHTML(r,i)).join('') : '<span class="empty">단계명을 입력하면 탭이 생성됩니다</span>') + umTab;
    $('#umNoti').innerHTML = st.tab==='um'
      ? `<div class="noti" role="status"><img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTQiIGhlaWdodD0iMTQiIHZpZXdCb3g9IjAgMCAxNCAxMy45OTQ5IiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxwYXRoIGQ9Ik02Ljk5OTgzIDAuODQwNzRDNy4zNDc1MSAwLjg0MDc0IDcuNjg5NzcgMC45Mjk5NTEgNy45OTI3NSAxLjEwMDUxQzguMjk1NjggMS4yNzEwNCA4LjU0ODk4IDEuNTE3NjYgOC43MjkzMiAxLjgxNDg2TDguNzMyNzQgMS44MTgyOEwxMy42OTczIDEwLjEwNjlMMTMuNzA0MiAxMC4xMTg4QzEzLjg4MDggMTAuNDI0NyAxMy45NzQ5IDEwLjc3MjEgMTMuOTc1OSAxMS4xMjU0QzEzLjk3NjkgMTEuNDc4NiAxMy44ODQyIDExLjgyNjggMTMuNzA5MyAxMi4xMzM3QzEzLjUzNDQgMTIuNDQwMiAxMy4yODIgMTIuNjk2NSAxMi45Nzc5IDEyLjg3NTRDMTIuNjczNiAxMy4wNTQzIDEyLjMyNzYgMTMuMTUwMSAxMS45NzQ3IDEzLjE1NEgyLjAyNDk4QzEuNjcyMDUgMTMuMTUwMSAxLjMyNjA3IDEzLjA1NDMgMS4wMjE4IDEyLjg3NTRDMC43MTc2NSAxMi42OTY1IDAuNDY1MjgyIDEyLjQ0MDIgMC4yOTAzNTYgMTIuMTMzN0MwLjExNTQyIDExLjgyNjggMC4wMjI3Nzc3IDExLjQ3ODYgMC4wMjM3NTQ3IDExLjEyNTRDMC4wMjQ3NDQgMTAuNzcyMSAwLjExODgyIDEwLjQyNDcgMC4yOTU0ODMgMTAuMTE4OEwwLjMwMjMxOSAxMC4xMDY5TDUuMjY2OTIgMS44MTgyOEw1LjI3MDM0IDEuODE0ODZDNS40NTA2NyAxLjUxNzY2IDUuNzAzOTggMS4yNzEwNCA2LjAwNjkxIDEuMTAwNTFDNi4zMDk4OSAwLjkyOTk1MSA2LjY1MjE0IDAuODQwNzQgNi45OTk4MyAwLjg0MDc0Wk02Ljk5OTgzIDIuNTQyODlDNi45NDQ3IDIuNTQyODkgNi44OTA2NyAyLjU1Njk2IDYuODQyNiAyLjU4MzlDNi43OTQ1OCAyLjYxMDk0IDYuNzUzMzQgMi42NDk2NSA2LjcyNDY4IDIuNjk2N0wxLjc2ODYzIDEwLjk2OTlMMS43MzYxNiAxMS4wNDY4QzEuNzI4ODQgMTEuMDczOCAxLjcyNTk4IDExLjEwMjMgMS43MjU5IDExLjEzMDVDMS43MjU4MiAxMS4xODYyIDEuNzM5NTMgMTEuMjQxIDEuNzY2OTIgMTEuMjg5NUMxLjc5NDczIDExLjMzODMgMS44MzY0MSAxMS4zNzg5IDEuODg0ODQgMTEuNDA3NEMxLjkzMzIyIDExLjQzNTggMS45ODc2NiAxMS40NTEyIDIuMDQzNzcgMTEuNDUxOEgxMS45NTU5QzEyLjAxMiAxMS40NTEyIDEyLjA2NjQgMTEuNDM1OCAxMi4xMTQ4IDExLjQwNzRDMTIuMTYzMiAxMS4zNzg5IDEyLjIwNDkgMTEuMzM4MyAxMi4yMzI3IDExLjI4OTVDMTIuMjYwMSAxMS4yNDEgMTIuMjczOCAxMS4xODYyIDEyLjI3MzggMTEuMTMwNUMxMi4yNzM2IDExLjA3NDQgMTIuMjU5MSAxMS4wMTg1IDEyLjIzMSAxMC45Njk5SDEyLjIyOTNMNy4yNzQ5OCAyLjY5NjdMNy4yMjM3MSAyLjYzMzQ3QzcuMjAzOTUgMi42MTQzMSA3LjE4MTI0IDIuNTk3NTIgNy4xNTcwNiAyLjU4MzlDNy4xMDg5OSAyLjU1Njk2IDcuMDU0OTUgMi41NDI4OSA2Ljk5OTgzIDIuNTQyODlaTTcuMDA0OTYgOS4xMDcxQzcuNDc0NjUgOS4xMDcxIDcuODU1ODEgOS40ODg1MyA3Ljg1NjAzIDkuOTU4MTdDNy44NTYwMyAxMC40MjggNy40NzQ3OCAxMC44MDkyIDcuMDA0OTYgMTAuODA5Mkg2Ljk5OTgzQzYuNTMgMTAuODA5MiA2LjE0ODc1IDEwLjQyOCA2LjE0ODc1IDkuOTU4MTdDNi4xNDg5NyA5LjQ4ODUzIDYuNTMwMTQgOS4xMDcxIDYuOTk5ODMgOS4xMDcxSDcuMDA0OTZaTTYuMTQ4NzUgNy42MTM0NVY1LjI2ODcyQzYuMTQ4OTcgNC43OTkwOCA2LjUzMDE0IDQuNDE3NjQgNi45OTk4MyA0LjQxNzY0QzcuNDY5NTIgNC40MTc2NCA3Ljg1MDY4IDQuNzk5MDggNy44NTA5IDUuMjY4NzJWNy42MTM0NUM3Ljg1MDkgOC4wODMyNyA3LjQ2OTY1IDguNDY0NTIgNi45OTk4MyA4LjQ2NDUyQzYuNTMgOC40NjQ1MiA2LjE0ODc1IDguMDgzMjcgNi4xNDg3NSA3LjYxMzQ1WiIgZmlsbD0iI0QzNjExNCIvPjwvc3ZnPgo=" width="14" height="14" alt=""><p>아래 표준 점검항목은 어느 단계에도 연결되어 있지 않습니다. 단계를 추가하거나 단계의 '점검항목 매핑'에서 선택하면 적용됩니다. (조회 전용)</p></div>`
      : '';

    const r = st.rows[st.tab];
    const sel2 = selectableKeys(r);
    const nChk2 = r ? sel2.filter(k => r.chk2.has(k)).length : 0;
    const head = `<div class="tr2${V?' v':''} head">${V?'':`<div class="c">${cbHTML(allState(nChk2, sel2.length), 'data-cb2all', !r || !sel2.length, '전체 선택')}</div>`}<div class="c">영역</div><div class="c">관리지표 / 핵심 Activity</div><div class="c">상세 가이드</div><div class="c">점검 시기</div><div class="c">출처</div><div class="c">점검 포함</div></div>`;
    const groupHead = (key, title) => `<div class="grp-h ${closed.has(key)?'closed':''}" data-grp="${key}"><img class="chev" src="data:image/svg+xml;base64,PHN2ZyBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjgiIGhlaWdodD0iOCIgdmlld0JveD0iMCAwIDggOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9Ikljb24vTW9uby9GaWxsZWQvQ2hldnJvbi9VcCI+CjxwYXRoIGlkPSJWZWN0b3IiIGQ9Ik00LjM3NDQxIDIuMzAwMzFMNi43NzM2NyA1LjA0MTAxQzcuMDU2NjYgNS4zNjQyOCA2LjgyNzA5IDUuODcwMzUgNi4zOTc0NSA1Ljg3MDM1SDEuNjAxMjJDMS4xNzE3IDUuODcwMzUgMC45NDIwOSA1LjM2NDUgMS4yMjQ4NiA1LjA0MTE5TDMuNjIxODQgMi4zMDA0OEMzLjgyMDk5IDIuMDcyNzcgNC4xNzUxNSAyLjA3MjY5IDQuMzc0NDEgMi4zMDAzMVoiIGZpbGw9IiM1RjY2NzUiLz4KPC9nPgo8L3N2Zz4K" width="8" height="8" alt=""><span>${title}</span></div>`;

    /* 미매핑 탭: 조회 전용 (체크/토글 비활성) */
    if (st.tab==='um') {
      const body = um.map(k => groupHead(`um-${k}`, `<em>${k}</em> 표준 점검항목 (미매핑)`) + (closed.has(`um-${k}`) ? '' :
        MASTER[k].map((it,ui) => `<div class="tr2${V?' v':''} um ${ui%2?'alt':''}" aria-disabled="true">
          ${V?'':`<div class="c">${cbHTML(false, '', true, '항목 선택')}</div>`}
          <div class="c"><span class="txt ar" style="text-align:center">${it.area}</span></div>
          <div class="c l"><span class="txt">${it.todo ? '<span class="tag todo">PM To-Do</span>' : ''}${esc(it.kpi)}${it.note ? `<span class="inote">${SVG_AST}<span>${esc(it.note)}</span></span>` : ''}</span></div>
          <div class="c l"><span class="txt"></span></div>
          <div class="c"><span class="txt" style="text-align:center">${it.when}</span></div>
          <div class="c"><span class="tag std">표준</span></div>
          <div class="c"><button type="button" class="toggle" aria-pressed="false" aria-label="점검 포함 (조회 전용)" disabled><i></i></button></div></div>`).join(''))).join('');
      $('#tbl2').innerHTML = head + body;
      return;
    }

    let html = '';
    const addDis = !!r && !r.common;
    html = groupHead('add','<em>직접 추가</em> 항목' + (addDis ? '<span class="note">공통 포함이 꺼져 있어 점검항목 개수에서 제외됩니다</span>' : ''));
    if (!closed.has('add')) html += added.map((a,ai)=>`<div class="tr2${V?' v':''} tall ${ai%2?'alt':''} ${addDis?'dis':(r&&r.off.has(`add-${ai}`)?'off':'')} ${r&&r.chk2.has(`add-${ai}`)?'chk':''}" ${addDis?'aria-disabled="true"':''}>
        ${V?'':`<div class="c top">${cbHTML(!addDis && !!r && !r.off.has(`add-${ai}`) && r.chk2.has(`add-${ai}`), `data-cb2="add-${ai}"`, addDis || !r || r.off.has(`add-${ai}`), '항목 선택')}</div>`}
        ${V?`<div class="c"><span class="txt ar ${a.area?'':'none'}" style="text-align:center">${a.area?esc(a.area):'-'}</span></div>`:`<div class="c top">${areaSelHTML(a, ai, addDis)}</div>`}
        ${V?`<div class="c l"><span class="txt ${a.kpi?'':'none'}">${a.kpi?esc(a.kpi):'-'}</span></div>`:`<div class="c"><textarea class="ta" data-f="add-kpi-${ai}" placeholder="예시) 통합시험 계획이 고객과 합의되었는가? (Y/N 증빙)" aria-label="관리지표 / 핵심 Activity" ${addDis?'disabled':''}>${esc(a.kpi)}</textarea></div>`}
        ${V?`<div class="c l">${a.guide&&a.guide.trim()?`<ul class="gl">${a.guide.split('\n').map(x=>x.replace(/^\s*[-·•]\s*/,'')).filter(x=>x.trim()).map(x=>`<li><img src="data:image/svg+xml;base64,PHN2ZyBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjIiIGhlaWdodD0iMiIgdmlld0JveD0iMCAwIDIgMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9IkJ1bGxldCI+CjxwYXRoIGlkPSImIzIyNjsmIzEyODsmIzE2MjsiIGQ9Ik0xIDJDMC44MTY2NjcgMiAwLjY0OTI0MiAxLjk1NTMgMC40OTc3MjcgMS44NjU5MUMwLjM0NjIxMiAxLjc3NSAwLjIyNSAxLjY1Mzc5IDAuMTM0MDkxIDEuNTAyMjdDMC4wNDQ2OTcgMS4zNTA3NiAwIDEuMTgzMzMgMCAxQzAgMC44MTUxNTIgMC4wNDQ2OTcgMC42NDc3MjcgMC4xMzQwOTEgMC40OTc3MjdDMC4yMjUgMC4zNDYyMTIgMC4zNDYyMTIgMC4yMjU3NTggMC40OTc3MjcgMC4xMzYzNjRDMC42NDkyNDIgMC4wNDU0NTQ3IDAuODE2NjY3IDAgMSAwQzEuMTg0ODUgMCAxLjM1MjI3IDAuMDQ1NDU0NyAxLjUwMjI3IDAuMTM2MzY0QzEuNjUzNzkgMC4yMjU3NTggMS43NzQyNCAwLjM0NjIxMiAxLjg2MzY0IDAuNDk3NzI3QzEuOTU0NTUgMC42NDc3MjcgMiAwLjgxNTE1MiAyIDFDMiAxLjE4MzMzIDEuOTU0NTUgMS4zNTA3NiAxLjg2MzY0IDEuNTAyMjdDMS43NzQyNCAxLjY1Mzc5IDEuNjUzNzkgMS43NzUgMS41MDIyNyAxLjg2NTkxQzEuMzUyMjcgMS45NTUzIDEuMTg0ODUgMiAxIDJaIiBmaWxsPSIjN0M4MzkwIi8+CjwvZz4KPC9zdmc+Cg==" width="2" height="2" alt=""><span>${esc(x)}</span></li>`).join('')}</ul>`:'<span class="txt none">-</span>'}</div>`:`<div class="c"><textarea class="ta" data-f="add-guide-${ai}" placeholder="상세 가이드 (AI 분석 참조) — AI가 이 항목을 판정할 때 참조합니다." aria-label="상세 가이드" ${addDis?'disabled':''}>${esc(a.guide)}</textarea></div>`}
        ${V?`<div class="c"><span class="txt ${a.when?'':'none'}" style="text-align:center">${a.when?esc(a.when):'-'}</span></div>`:`<div class="c top"><input type="text" class="inp" data-f="add-when-${ai}" value="${esc(a.when)}" placeholder="예시) 분석단계 말" aria-label="점검 시기" ${addDis?'disabled':''}></div>`}
        <div class="c top"><span class="tag add">추가</span></div>
        <div class="c top"><button type="button" class="toggle ${addOn(r,ai)?'on':''}" data-add="${ai}" aria-pressed="${addOn(r,ai)}" aria-label="점검 포함" ${addDis?'disabled':''}><i></i></button></div></div>`).join('');

    if (r) {
      const gs = [...ordered(r.map), '공통'];
      gs.forEach(k => {
        const gDis = k==='공통' && !r.common;
        const title = (k==='공통' ? '<em>공통</em> 점검항목' : `<em>${k}</em> 점검항목`) + '<span class="std">(표준항목)</span>' + (gDis ? '<span class="note">공통 포함이 꺼져 있어 점검항목 개수에서 제외됩니다</span>' : '');
        html += groupHead(k, title);
        if (closed.has(k)) return;
        html += MASTER[k].map((it,ii) => {
          const id = `${k}-${ii}`, on = !r.off.has(id);
          return `<div class="tr2${V?' v':''} ${it.g.length?'tall':''} ${ii%2?'alt':''} ${gDis?'dis':(on?'':'off')} ${r.chk2.has(id)?'chk':''}" ${gDis?'aria-disabled="true"':''}>
            ${V?'':`<div class="c">${cbHTML(!gDis && on && r.chk2.has(id), `data-cb2="${id}"`, gDis || !on, '항목 선택')}</div>`}
            <div class="c"><span class="txt ar" style="text-align:center">${it.area}</span></div>
            <div class="c l"><span class="txt"${it.ai ? ` title="AI 점검 시 고려사항: ${esc(it.ai)}"` : ''}>${it.todo ? '<span class="tag todo">PM To-Do</span>' : ''}${esc(it.kpi)}${it.note ? `<span class="inote">${SVG_AST}<span>${esc(it.note)}</span></span>` : ''}</span></div>
            <div class="c l">${it.g.length?`<ul class="gl">${it.g.map(x=>`<li><img src="data:image/svg+xml;base64,PHN2ZyBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjIiIGhlaWdodD0iMiIgdmlld0JveD0iMCAwIDIgMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9IkJ1bGxldCI+CjxwYXRoIGlkPSImIzIyNjsmIzEyODsmIzE2MjsiIGQ9Ik0xIDJDMC44MTY2NjcgMiAwLjY0OTI0MiAxLjk1NTMgMC40OTc3MjcgMS44NjU5MUMwLjM0NjIxMiAxLjc3NSAwLjIyNSAxLjY1Mzc5IDAuMTM0MDkxIDEuNTAyMjdDMC4wNDQ2OTcgMS4zNTA3NiAwIDEuMTgzMzMgMCAxQzAgMC44MTUxNTIgMC4wNDQ2OTcgMC42NDc3MjcgMC4xMzQwOTEgMC40OTc3MjdDMC4yMjUgMC4zNDYyMTIgMC4zNDYyMTIgMC4yMjU3NTggMC40OTc3MjcgMC4xMzYzNjRDMC42NDkyNDIgMC4wNDU0NTQ3IDAuODE2NjY3IDAgMSAwQzEuMTg0ODUgMCAxLjM1MjI3IDAuMDQ1NDU0NyAxLjUwMjI3IDAuMTM2MzY0QzEuNjUzNzkgMC4yMjU3NTggMS43NzQyNCAwLjM0NjIxMiAxLjg2MzY0IDAuNDk3NzI3QzEuOTU0NTUgMC42NDc3MjcgMiAwLjgxNTE1MiAyIDFDMiAxLjE4MzMzIDEuOTU0NTUgMS4zNTA3NiAxLjg2MzY0IDEuNTAyMjdDMS43NzQyNCAxLjY1Mzc5IDEuNjUzNzkgMS43NzUgMS41MDIyNyAxLjg2NTkxQzEuMzUyMjcgMS45NTUzIDEuMTg0ODUgMiAxIDJaIiBmaWxsPSIjN0M4MzkwIi8+CjwvZz4KPC9zdmc+Cg==" width="2" height="2" alt=""><span>${esc(x)}</span></li>`).join('')}</ul>`:'<span class="txt none">-</span>'}</div>
            <div class="c"><span class="txt" style="text-align:center">${it.when}</span></div>
            <div class="c"><span class="tag std">표준</span></div>
            <div class="c"><button type="button" class="toggle ${on?'on':''}" data-item="${id}" aria-pressed="${on}" aria-label="점검 포함" ${gDis?'disabled':''}><i></i></button></div></div>`;
        }).join('');
        const bx = BL_EXCL[k];
        const bxOn = !!(bx && r.blxIn && r.blxIn.has(k));   // Baseline 제외 항목도 [점검 포함] 토글로 포함 가능 (기본 Off)
        if (bx) html += `<div class="tr2${V?' v':''} blx ${bxOn?'blx-on':'off'}">
            ${V?'':`<div class="c">${cbHTML(false, '', true, '항목 선택')}</div>`}
            <div class="c"><span class="txt ar" style="text-align:center">${bx.area}</span></div>
            <div class="c l"><span class="txt">${esc(bx.kpi)}</span></div>
            <div class="c l"><span class="txt">표준 점검항목에서 제외 — <b>주요 일정 관리 &gt; Baseline 관리</b>의 합의 계획일 2개월 전부터 점검항목으로 도출되어 AI가 점검하고, PM To-Do로 안내합니다.</span></div>
            <div class="c"><span class="txt" style="text-align:center">${bx.when}</span></div>
            <div class="c"><span class="tag blx">제외</span></div>
            <div class="c"><button type="button" class="toggle ${bxOn?'on':''}" data-blx="${k}" aria-pressed="${bxOn}" aria-label="점검 포함 (Baseline 제외 항목)" ${V?'disabled':''}><i></i></button></div></div>`;
      });
    }
    $('#tbl2').innerHTML = head + html;
  }

  /* 재렌더(innerHTML 교체) 후에도 입력 중인 필드의 포커스·커서 위치를 유지 */
  const render = () => {
    const a = document.activeElement, f = a && a.dataset && a.dataset.f;
    const s = f ? [a.selectionStart, a.selectionEnd, a.scrollTop] : null;
    render1(); render2(); applyView(); dpPlace(); asPlace(); msSync();
    if (!f) return;
    const n = document.querySelector(`[data-f="${f}"]`);
    if (n && !n.disabled) { st.restoring = true; n.focus({preventScroll:true}); st.restoring = false; try { n.setSelectionRange(s[0], s[1]); } catch(_){} n.scrollTop = s[2]; }
  };

  /* ---------- 입력 필드 (단계명 / 직접 추가 항목) ---------- */
  document.addEventListener('input', e => {
    const f = e.target.dataset && e.target.dataset.f; if (!f) return;
    const v = e.target.value; let m;
    if ((m = f.match(/^name-(\d+)$/))) { st.rows[+m[1]].name = v; st.saved = false; render2(); }   // 탭명 즉시 반영 (입력 중인 #tbl 은 건드리지 않음 → 한글 IME 안전)
    else if ((m = f.match(/^add-(kpi|guide|when)-(\d+)$/))) added[+m[2]][m[1]] = v;
    else if ((m = f.match(/^[dp]([se])-(\d+)$/))) dpType(+m[2], m[1], e.target);   // 기준일 직접 입력 (표 입력칸 / 달력 상단 필드)
  });
  /* 기준일 입력칸·달력 상단 필드에 포커스(탭 이동 포함)되면 달력 열기 / 활성 필드 전환 */
  document.addEventListener('focusin', e => {
    const t = e.target; if (st.restoring || !t.matches || !t.matches('#tbl input.dinp, #tbl input.pfinp')) return;
    const i = +(t.dataset.idx ?? st.dp?.i), w = t.dataset.which;
    if (st.dp && st.dp.i === i) { if (dpSwitch(w)) render(); return; }
    if (st.dp && st.dp.typed) dpCommit();   // 다른 행으로 이동 시 입력 중이던 값 확정
    closeSB(); selectRow(i); dpOpen(i, w); render();
  });
  document.addEventListener('keydown', e => {
    if (e.isComposing) return;
    /* 영역 SelectBox 키보드: ↑↓ 이동 · Enter 선택 · Esc 닫기 */
    if (st.asOpen !== null) {
      const n = AREA_OPTS.length;
      if (e.key === 'Escape') { st.asOpen = null; st.asKb = -1; }
      else if (e.key === 'ArrowDown') { e.preventDefault(); st.asKb = (st.asKb + 1) % n; }
      else if (e.key === 'ArrowUp') { e.preventDefault(); st.asKb = (st.asKb - 1 + n) % n; }
      else if ((e.key === 'Enter' || e.key === ' ') && st.asKb >= 0) { e.preventDefault(); added[st.asOpen].area = AREA_OPTS[st.asKb]; st.asOpen = null; st.asKb = -1; st.saved = false; }
      else return;
      render(); if (st.asOpen === null) { const t = document.activeElement; t && t.blur && t.blur(); } return;
    }
    if (st.dp && e.key === 'Enter' && e.target.matches && e.target.matches('input.dinp, input.pfinp')) { e.preventDefault(); dpCommit(); render(); return; }
    if (st.dp && e.key === 'Escape') { if (st.dp.pop) st.dp.pop = null; else st.dp = null; render(); return; }
    if (e.key === 'Enter' && e.target.matches && e.target.matches('input.inp[data-f]')) e.target.blur();
  });

  /* ---------- actions ---------- */
  const selectRow = i => { st.sel=i; if (st.rows[i].name) st.tab=i; };
  const openSB = i => { selectRow(i); st.open=i; st.kb=-1; };
  const closeSB = () => { if (st.open===null) return; st.flash=st.open; st.open=null; };
  function pick(i,opt){
    const r=st.rows[i];
    if (opt==='없음') r.map=[];
    else if (r.map.includes(opt)) r.map=r.map.filter(o=>o!==opt);
    else r.map=[...r.map,opt];
    st.saved=false;
  }

  document.addEventListener('click', e => {
    if (justDragged) return;
    if (!e.target.isConnected) return;   // focusin 에서 이미 재렌더되어 분리된 요소의 click 은 무시
    if (st.asOpen !== null) st.asOpen = null;   // #tbl2 바깥 클릭 → 영역 SelectBox 닫기
    /* DatePicker */
    const dpa = e.target.closest('#tbl [data-dp]');
    if (dpa) { dpAction(dpa); render(); return; }
    if (st.dp && !e.target.closest('[data-dpbox]')) { if (st.dp.typed) dpCommit(); else st.dp = null; }   // 바깥 클릭: 직접 입력했으면 확정, 아니면 취소
    /* 체크박스 (단계/기간 표) */
    const cb1 = e.target.closest('#tbl [data-cb1]');
    if (cb1) { const r = st.rows[+cb1.dataset.cb1]; st.checked.has(r) ? st.checked.delete(r) : st.checked.add(r); closeSB(); render(); return; }
    if (e.target.closest('#tbl [data-cb1all]')) { closeSB(); if (st.checked.size === st.rows.length) st.checked.clear(); else st.rows.forEach(r => st.checked.add(r)); render(); return; }

    const a = e.target.closest('#tbl [data-act]');
    if (a) {
      const i = +a.dataset.idx, act = a.dataset.act;
      if (act==='toggleOpen') { if (st.open===i) closeSB(); else { closeSB(); openSB(i); } }
      else if (act==='pick') pick(i, a.dataset.opt);
      else if (act==='clear') { st.rows[i].map=[]; st.saved=false; }
      else if (act==='common') { closeSB(); const r=st.rows[i]; r.common=!r.common; st.flash=i; selectRow(i); st.saved=false; }
      render(); return;
    }
    if (st.open!==null && !e.target.closest('[data-pop]')) closeSB();
    const row = e.target.closest('#tbl .tr[data-row]');
    if (row) selectRow(+row.dataset.row);
    if (e.target.closest('#saveBtn')) { closeSB(); render();   // 변경 있으면 '설정 확정・변경 내용 확인' 팝업 → 사유 입력 후 확정
      return cfOpen({period:true, item:true}, n => { const a = enterSavedView('period'); toast('ok', (n ? `단계/기간 설정이 저장되었습니다. (변경 ${n}건 기록)` : '단계/기간 설정이 저장되었습니다.') + (a ? ` Baseline 합의 계획일 ${a}건 자동 입력(단계 종료일 +2주)` : '')); }); }
    render();
  });

  document.addEventListener('keydown', e => {
    const fcb = document.activeElement && document.activeElement.closest && document.activeElement.closest('.cb[tabindex]');
    if (fcb && (e.key===' ' || e.key==='Enter')) {
      e.preventDefault();
      const sel = fcb.dataset.cb1 ? `[data-cb1="${fcb.dataset.cb1}"]` : fcb.dataset.cb2 ? `[data-cb2="${fcb.dataset.cb2}"]` : fcb.hasAttribute('data-cb1all') ? '[data-cb1all]' : '[data-cb2all]';
      fcb.click();
      const again = document.querySelector(sel); if (again) again.focus();
      return;
    }
    if (st.open===null) return;
    const n = OPTIONS.length+1;
    if (e.key==='Escape'){ closeSB(); }
    else if (e.key==='ArrowDown'){ e.preventDefault(); st.kb=(st.kb+1)%n; }
    else if (e.key==='ArrowUp'){ e.preventDefault(); st.kb=(st.kb-1+n)%n; }
    else if ((e.key==='Enter'||e.key===' ') && st.kb>=0){ e.preventDefault(); pick(st.open, st.kb===0?'없음':OPTIONS[st.kb-1]); }
    else return;
    render();
  });

  $('#stageTabs').addEventListener('click', e => {
    const t = e.target.closest('[data-tab]'); if (!t) return;
    e.stopPropagation(); closeSB();
    if (t.dataset.tab==='um') st.tab = 'um';
    else { st.tab = +t.dataset.tab; st.sel = st.tab; }
    render();
  });
  /* ---------- 드래그 앤 드롭 (단계/기간 표 행 순서 변경 · Figma DragDrop/Table) ---------- */
  const tbl = $("#tbl");
  let justDragged = false;   // 드래그 직후 click 이 행 선택을 바꾸지 않도록
  let drag = null;   // {from, to, ghost, line, src, offsetY, rows:[{i,top,h}]}

  function rowBoxes(){
    return [...tbl.querySelectorAll('.tr[data-row]')].map(el => ({ i:+el.dataset.row, top:el.offsetTop, h:el.offsetHeight }));
  }
  tbl.addEventListener('pointerdown', e => {
    const h = e.target.closest('[data-handle]'); if (!h || e.button !== 0) return;
    e.preventDefault();
    if (st.open !== null || st.dp) { closeSB(); st.dp = null; render(); }
    const from = +h.closest('.tr').dataset.row;
    const src = tbl.querySelector(`.tr[data-row="${from}"]`);
    const ghost = src.cloneNode(true);
    ghost.classList.remove('sel','chk','open');
    ghost.classList.add('drag-ghost');
    ghost.removeAttribute('data-row');
    ghost.style.top = src.offsetTop + 'px';
    ghost.style.width = src.offsetWidth + 'px';
    const line = document.createElement('div'); line.className = 'drop-line';
    tbl.append(ghost, line);
    src.classList.add('drag-src');
    document.body.classList.add('is-dragging');
    const tblTop = tbl.getBoundingClientRect().top;
    drag = { from, to: from, ghost, line, src, offsetY: e.clientY - tblTop - src.offsetTop, rows: rowBoxes() };
    placeLine();
    h.setPointerCapture && h.setPointerCapture(e.pointerId);
  });
  /* 드롭 위치에 파란 라인을 그리고, 떠 있는 행(카드)을 라인 바로 아래에 스냅 (Figma DragDrop/Table) */
  function placeLine(){
    const {rows, to, from, line, ghost} = drag;
    const same = to === from || to === from + 1;
    const end = to >= rows.length;
    const y = end ? rows[rows.length-1].top + rows[rows.length-1].h : rows[to].top;
    line.style.display = same ? 'none' : 'block';
    line.style.top = (y - 3) + 'px';
    ghost.style.top = (same ? rows[from].top : end ? y - ghost.offsetHeight - 4 : y + 2) + 'px';
  }
  document.addEventListener('pointermove', e => {
    if (!drag) return;
    const y = e.clientY - tbl.getBoundingClientRect().top;
    let to = drag.rows.length;
    for (const r of drag.rows) { if (y < r.top + r.h / 2) { to = r.i; break; } }
    drag.moved = true;
    if (to !== drag.to) { drag.to = to; placeLine(); }
  });
  function finishDrag(apply){
    if (!drag) return;
    const {from, to} = drag;
    drag.ghost.remove(); drag.line.remove(); drag.src.classList.remove('drag-src');
    document.body.classList.remove('is-dragging');
    const moved_ = drag.moved; drag = null;
    if (moved_) { justDragged = true; setTimeout(() => justDragged = false, 0); }
    if (!apply || to === from || to === from + 1) return;
    const selRow = st.rows[st.sel], tabRow = st.rows[st.tab];
    const [moved] = st.rows.splice(from, 1);
    st.rows.splice(to > from ? to - 1 : to, 0, moved);
    st.rows.forEach((r,i) => r.no = i + 1);           // 순서 재번호
    st.sel = st.rows.indexOf(selRow);
    st.tab = tabRow ? st.rows.indexOf(tabRow) : st.tab;
    st.flash = st.rows.indexOf(moved);
    st.saved = false;
    render();
  }
  document.addEventListener('pointerup', () => finishDrag(true));
  document.addEventListener('pointercancel', () => finishDrag(false));
  document.addEventListener('keydown', e => { if (drag && e.key === 'Escape') finishDrag(false); }, true);

  $('#tbl2').addEventListener('click', e => {
    e.stopPropagation(); closeSB(); st.dp = null;
    /* 영역 SelectBox */
    const asv = e.target.closest('[data-asv]');
    if (asv) { added[+asv.dataset.ai].area = AREA_OPTS[+asv.dataset.asv]; st.asOpen = null; st.asKb = -1; st.saved = false; return render(); }
    const ast = e.target.closest('[data-as]');
    if (ast) { const ai = +ast.dataset.as; st.asOpen = st.asOpen===ai ? null : ai; st.asKb = -1; return render(); }
    if (st.asOpen !== null && !e.target.closest('[data-aspop]')) st.asOpen = null;   // 바깥 클릭 시 닫기
    /* 체크박스 (단계별 점검항목) */
    const cb2 = e.target.closest('[data-cb2]');
    if (cb2) { const r = st.rows[st.tab], k = cb2.dataset.cb2; if (r) r.chk2.has(k) ? r.chk2.delete(k) : r.chk2.add(k); return render(); }
    if (e.target.closest('[data-cb2all]')) {
      const r = st.rows[st.tab], keys = selectableKeys(r);
      if (r) { const all = keys.every(k => r.chk2.has(k)); keys.forEach(k => all ? r.chk2.delete(k) : r.chk2.add(k)); }
      return render();
    }
    const it = e.target.closest('[data-item]');
    if (it){ const r=st.rows[st.tab], id=it.dataset.item; if (id.startsWith('공통-') && !r.common) return render(); r.off.has(id)?r.off.delete(id):(r.off.add(id), r.chk2.delete(id)); st.flash=st.tab; st.saved=false; return render(); }
    const bxt = e.target.closest('[data-blx]');
    if (bxt){ const r=st.rows[st.tab]; if (r){ const k=bxt.dataset.blx; r.blxIn = r.blxIn || new Set(); r.blxIn.has(k)?r.blxIn.delete(k):r.blxIn.add(k); st.flash=st.tab; st.saved=false; } return render(); }
    const ad = e.target.closest('[data-add]');
    if (ad){ const r=st.rows[st.tab]; if (r && r.common){ const id=`add-${ad.dataset.add}`; r.off.has(id)?r.off.delete(id):(r.off.add(id), r.chk2.delete(id)); st.flash=st.tab; st.saved=false; } return render(); }
    const h = e.target.closest('[data-grp]');
    if (h){ const k=h.dataset.grp; closed.has(k)?closed.delete(k):closed.add(k); return render(); }
    render();
  });
  $('#saveBtn2').addEventListener('click', e => { e.stopPropagation(); closeSB(); render(); cfOpen({item:true}, n => { enterSavedView('item'); toast('ok', n ? `단계별 점검항목이 저장되었습니다. (변경 ${n}건 기록)` : '단계별 점검항목이 저장되었습니다.'); }); });

  /* ---------- toast ---------- */
  let tt;
  let toastAct = null;   // {label, fn} — 토스트 우측 액션
  function toast(kind, msg, act){
    $('#toastIc').innerHTML = kind==='ok'
      ? '<span class="okdot"><img src="data:image/svg+xml;base64,PHN2ZyBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjciIGhlaWdodD0iNyIgdmlld0JveD0iMCAwIDcgNyIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgaWQ9Imljb24iPgo8cGF0aCBpZD0iSWNvbnMgKFN0cm9rZSkiIGQ9Ik01LjY4NzA3IDEuNTc5MzJDNS44NTc4MSAxLjQwODM3IDYuMTM0NzYgMS40MDg1OSA2LjMwNTczIDEuNTc5MzJDNi40NzY2NiAxLjc1MDA0IDYuNDc3MjggMi4wMjcgNi4zMDY1OCAyLjE5Nzk3TDMuMDg4NTYgNS40MjAyNkMzLjAwMzU3IDUuNTA1MzcgMi44ODY2NSA1LjU1MTcxIDIuNzY2NDIgNS41NDg0M0MyLjY0NjM3IDUuNTQ1MDcgMi41MzI5NiA1LjQ5MjYyIDIuNDUyODIgNS40MDMxN0wwLjY3ODA0IDMuNDE5ODlDMC41MTY5NDkgMy4yMzk4NiAwLjUzMjIxIDIuOTYzMjMgMC43MTIyMTkgMi44MDIwOUMwLjg5MjIzNiAyLjY0MTI1IDEuMTY4OTQgMi42NTY0MSAxLjMzMDAyIDIuODM2MjdMMi43OTU0NyA0LjQ3NDMzTDUuNjg3MDcgMS41NzkzMloiIGZpbGw9IiNGRkZGRkYiLz4KPC9nPgo8L3N2Zz4K" width="7" height="7" alt=""></span>'
      : '<img src="data:image/svg+xml;base64,PHN2ZyBvdmVyZmxvdz0idmlzaWJsZSIgc3R5bGU9ImRpc3BsYXk6IGJsb2NrOyIgd2lkdGg9IjE0IiBoZWlnaHQ9IjE0IiB2aWV3Qm94PSIwIDAgMTQgMTQiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxnIGlkPSJJY29uL01vbm8vTGluZS9BbGVydC9XYXJuaW5nIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzBfNjEpIj4KPHBhdGggaWQ9Ikljb25zICAoU3Ryb2tlKSIgZD0iTTYuOTk5ODMgMC44NDEwNDRDNy4zNDc1MSAwLjg0MTA0NCA3LjY4OTc3IDAuOTMwMjg2IDcuOTkyNzUgMS4xMDA5QzguMjk1NjggMS4yNzE1IDguNTQ4OTggMS41MTgyMSA4LjcyOTMyIDEuODE1NTJMOC43MzI3NCAxLjgxODk0TDEzLjY5NzMgMTAuMTEwNUwxMy43MDQyIDEwLjEyMjVDMTMuODgwOCAxMC40Mjg1IDEzLjk3NDkgMTAuNzc2IDEzLjk3NTkgMTEuMTI5NEMxMy45NzY5IDExLjQ4MjggMTMuODg0MiAxMS44MzExIDEzLjcwOTMgMTIuMTM4MUMxMy41MzQ0IDEyLjQ0NDcgMTMuMjgyIDEyLjcwMSAxMi45Nzc5IDEyLjg4MDFDMTIuNjczNiAxMy4wNTkgMTIuMzI3NiAxMy4xNTQ4IDExLjk3NDcgMTMuMTU4N0gyLjAyNDk4QzEuNjcyMDUgMTMuMTU0OCAxLjMyNjA3IDEzLjA1OSAxLjAyMTggMTIuODgwMUMwLjcxNzY1IDEyLjcwMSAwLjQ2NTI4MiAxMi40NDQ3IDAuMjkwMzU2IDEyLjEzODFDMC4xMTU0MiAxMS44MzExIDAuMDIyNzc3NyAxMS40ODI4IDAuMDIzNzU0NyAxMS4xMjk0QzAuMDI0NzQ0IDEwLjc3NiAwLjExODgyIDEwLjQyODUgMC4yOTU0ODMgMTAuMTIyNUwwLjMwMjMxOSAxMC4xMTA1TDUuMjY2OTIgMS44MTg5NEw1LjI3MDM0IDEuODE1NTJDNS40NTA2NyAxLjUxODIxIDUuNzAzOTggMS4yNzE1IDYuMDA2OTEgMS4xMDA5QzYuMzA5ODkgMC45MzAyODcgNi42NTIxNCAwLjg0MTA0NCA2Ljk5OTgzIDAuODQxMDQ0Wk02Ljk5OTgzIDIuNTQzODFDNi45NDQ3IDIuNTQzODEgNi44OTA2NyAyLjU1Nzg4IDYuODQyNiAyLjU4NDg0QzYuNzk0NTggMi42MTE4OCA2Ljc1MzM0IDIuNjUwNjEgNi43MjQ2OCAyLjY5NzY3TDEuNzY4NjMgMTAuOTczOUwxLjczNjE2IDExLjA1MDhDMS43Mjg4NCAxMS4wNzc4IDEuNzI1OTggMTEuMTA2MyAxLjcyNTkgMTEuMTM0NkMxLjcyNTgyIDExLjE5MDIgMS43Mzk1MyAxMS4yNDUxIDEuNzY2OTIgMTEuMjkzNUMxLjc5NDczIDExLjM0MjQgMS44MzY0MSAxMS4zODMgMS44ODQ4NCAxMS40MTE1QzEuOTMzMjIgMTEuNDM5OSAxLjk4NzY2IDExLjQ1NTMgMi4wNDM3NyAxMS40NTZIMTEuOTU1OUMxMi4wMTIgMTEuNDU1MyAxMi4wNjY0IDExLjQzOTkgMTIuMTE0OCAxMS40MTE1QzEyLjE2MzIgMTEuMzgzIDEyLjIwNDkgMTEuMzQyNCAxMi4yMzI3IDExLjI5MzVDMTIuMjYwMSAxMS4yNDUxIDEyLjI3MzggMTEuMTkwMiAxMi4yNzM4IDExLjEzNDZDMTIuMjczNiAxMS4wNzg0IDEyLjI1OTEgMTEuMDIyNSAxMi4yMzEgMTAuOTczOUgxMi4yMjkzTDcuMjc0OTggMi42OTc2N0w3LjIyMzcxIDIuNjM0NDJDNy4yMDM5NSAyLjYxNTI1IDcuMTgxMjQgMi41OTg0NiA3LjE1NzA2IDIuNTg0ODRDNy4xMDg5OSAyLjU1Nzg4IDcuMDU0OTUgMi41NDM4MSA2Ljk5OTgzIDIuNTQzODFaTTcuMDA0OTYgOS4xMTAzOUM3LjQ3NDY1IDkuMTEwMzkgNy44NTU4MSA5LjQ5MTk2IDcuODU2MDMgOS45NjE3N0M3Ljg1NjAzIDEwLjQzMTggNy40NzQ3OCAxMC44MTMxIDcuMDA0OTYgMTAuODEzMUg2Ljk5OTgzQzYuNTMgMTAuODEzMSA2LjE0ODc1IDEwLjQzMTggNi4xNDg3NSA5Ljk2MTc3QzYuMTQ4OTcgOS40OTE5NiA2LjUzMDE0IDkuMTEwMzkgNi45OTk4MyA5LjExMDM5SDcuMDA0OTZaTTYuMTQ4NzUgNy42MTYxOVY1LjI3MDYyQzYuMTQ4OTcgNC44MDA4MSA2LjUzMDE0IDQuNDE5MjQgNi45OTk4MyA0LjQxOTI0QzcuNDY5NTIgNC40MTkyNCA3Ljg1MDY4IDQuODAwODEgNy44NTA5IDUuMjcwNjJWNy42MTYxOUM3Ljg1MDkgOC4wODYxOSA3LjQ2OTY1IDguNDY3NTggNi45OTk4MyA4LjQ2NzU4QzYuNTMgOC40Njc1OCA2LjE0ODc1IDguMDg2MTkgNi4xNDg3NSA3LjYxNjE5WiIgZmlsbD0iI0ZGNzMwMCIvPgo8L2c+CjwvZz4KPGRlZnM+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMF82MSI+CjxyZWN0IHdpZHRoPSIxNCIgaGVpZ2h0PSIxNCIgZmlsbD0id2hpdGUiLz4KPC9jbGlwUGF0aD4KPC9kZWZzPgo8L3N2Zz4K" width="14" height="14" alt="">';
    toastAct = act || null;
    $('#toastMore').style.display = act ? '' : 'none';
    if (act) $('#toastMore').firstChild.textContent = act.label + ' ';
    $('#toastTx').textContent = msg; $('#toastTx').title = msg;
    $('#toast').classList.add('show');
    clearTimeout(tt); tt = setTimeout(()=>$('#toast').classList.remove('show'), act ? 8000 : 3000);   // 액션 있는 토스트는 누를 시간 확보
  }

  /* ---------- 주요 일정 관리 (아코디언 · Figma 841:501440) ----------
     Collapse(기본) ↔ Expand. Baseline 관리 / Open 일자 관리 탭, 행 추가·삭제·저장, 드래그 순서 변경,
     단일 날짜 Input + DatePicker(싱글형). 미설정 시 기본값 = Baseline: 분석/설계 단계 종료일, Open: 테스트 단계 종료일 */
  var msReady = false;
  const MS_TABS = {
    base: {tab:'Baseline 관리', name:'Baseline 명', date:'합의 계획일', ph:'Baseline 명을 입력하세요',
           info:"Baseline 합의 계획일을 관리합니다. 계획일이 지나도 합의가 확인되지 않으면 직책자 대시보드에 '미합의'로 표시됩니다."},
    open: {tab:'Open 일자 관리', name:'Open 명', date:'Open 계획일', ph:'Open 명을 입력하세요 (예: 1차 Open)',
           info:"Open 계획일을 관리합니다. 단계적 오픈 등 여러 차례인 경우 행을 추가해 '1차/2차 Open'으로 관리할 수 있습니다. 계획일 경과 후 Open이 확인되지 않으면 직책자 대시보드에 표시됩니다."},
  };
  const ms = {
    open: false, tab: 'base', dp: null, err: null, dragFrom: null,
    rows: {
      /* 예시 데이터 */
      base: [ {name:'착수/분석 Baseline', date:new Date(2024,7,26), def:'착수/분석'}, {name:'설계 Baseline', date:new Date(2024,8,26), def:'설계'} ],   // 샘플: 단계 종료일 +2주로 입력된 상태 (Monthly 감지 시 변경 전 값 노출)   // 처음 진입: 유형별 Baseline 명 자동 · 합의 계획일은 첫 [저장] 시 단계 종료일 +2주
      open: [ {name:'1차 Open', date:new Date(2024,11,28), def:'테스트'}, {name:'2차 Open', date:null, def:null} ],
    },
    checked: {base:new Set(), open:new Set()},
    na: {base:false, open:false},   // 비대상 — 기본 OFF
  };
  const SVG_CLOCK = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M12.4602 7C12.4602 3.98453 10.0155 1.53979 7 1.53979C3.98453 1.53979 1.53979 3.98453 1.53979 7C1.53979 10.0155 3.98453 12.4602 7 12.4602C10.0155 12.4602 12.4602 10.0155 12.4602 7ZM6.33521 3.59741C6.33521 3.23014 6.63273 2.93262 7 2.93262C7.36727 2.93262 7.66479 3.23014 7.66479 3.59741V6.33521H10.4026C10.7699 6.33521 11.0674 6.63273 11.0674 7C11.0674 7.36727 10.7699 7.66479 10.4026 7.66479H7C6.63273 7.66479 6.33521 7.36727 6.33521 7V3.59741ZM13.7898 7C13.7898 10.75 10.75 13.7898 7 13.7898C3.24999 13.7898 0.210205 10.75 0.210205 7C0.210205 3.24999 3.24999 0.210205 7 0.210205C10.75 0.210205 13.7898 3.24999 13.7898 7Z" style="fill:var(--neutral-600)"/></svg>';
  const SVG_CHEV = (w=12,h=12,cls='') => `<svg class="${cls}" width="${w}" height="${h}" viewBox="0 0 8 12" fill="none" aria-hidden="true"><path d="M7.55322 8.93005C7.74848 8.63716 7.74848 8.1624 7.55322 7.86951L4.35303 3.06921C4.15775 2.77661 3.84119 2.77642 3.646 3.06921L0.445801 7.86951C0.250799 8.16233 0.250799 8.63723 0.445801 8.93005C0.640998 9.22285 0.957554 9.22265 1.15283 8.93005L3.99951 4.66003L6.84619 8.93005C7.04145 9.22295 7.35796 9.22295 7.55322 8.93005Z" style="fill:var(--neutral-600)"/></svg>`;
  const SVG_CAL = '<svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M8.90015 4.84985H1.09985V7.37549C1.09985 7.73273 1.10069 7.97229 1.11572 8.15674C1.13032 8.3354 1.15584 8.42098 1.18408 8.47656C1.25838 8.62239 1.37761 8.74162 1.52344 8.81592C1.57902 8.84416 1.6646 8.86968 1.84326 8.88428C2.02771 8.89931 2.26727 8.90015 2.62451 8.90015H7.37549C7.73273 8.90015 7.97229 8.89931 8.15674 8.88428C8.3354 8.86968 8.42098 8.84416 8.47656 8.81592C8.62239 8.74162 8.74162 8.62239 8.81592 8.47656C8.84416 8.42098 8.86968 8.3354 8.88428 8.15674C8.89931 7.97229 8.90015 7.73273 8.90015 7.37549V4.84985ZM6.40015 2.5V1.72485H3.59985V2.5C3.59985 2.76234 3.38734 2.97485 3.125 2.97485C2.86266 2.97485 2.65015 2.76234 2.65015 2.5V1.72485H2.62451C2.26727 1.72485 2.02771 1.72569 1.84326 1.74072C1.6646 1.75532 1.57902 1.78084 1.52344 1.80908C1.37761 1.88338 1.25838 2.00261 1.18408 2.14844C1.15584 2.20402 1.13032 2.2896 1.11572 2.46826C1.10069 2.65271 1.09985 2.89227 1.09985 3.24951V3.90015H8.90015V3.24951C8.90015 2.89227 8.89931 2.65271 8.88428 2.46826C8.86968 2.2896 8.84416 2.20402 8.81592 2.14844C8.74162 2.00261 8.62239 1.88338 8.47656 1.80908C8.42098 1.78084 8.3354 1.75532 8.15674 1.74072C7.97229 1.72569 7.73273 1.72485 7.37549 1.72485H7.34985V2.5C7.34985 2.76234 7.13734 2.97485 6.875 2.97485C6.61267 2.97485 6.40015 2.76234 6.40015 2.5ZM9.84985 7.37549C9.84985 7.71747 9.85051 8.0027 9.83154 8.23486C9.81211 8.47261 9.76977 8.69693 9.66187 8.90869C9.49655 9.23288 9.23288 9.49655 8.90869 9.66187C8.69693 9.76976 8.47261 9.81211 8.23486 9.83154C8.0027 9.85051 7.71747 9.84985 7.37549 9.84985H2.62451C2.28253 9.84985 1.9973 9.85051 1.76514 9.83154C1.52739 9.81211 1.30307 9.76976 1.09131 9.66187C0.767118 9.49655 0.503449 9.23288 0.338135 8.90869C0.230235 8.69693 0.187893 8.47261 0.168457 8.23486C0.149489 8.0027 0.150146 7.71747 0.150146 7.37549V3.24951C0.150146 2.90753 0.149489 2.6223 0.168457 2.39014C0.187893 2.15239 0.230235 1.92807 0.338135 1.71631C0.503449 1.39212 0.767118 1.12845 1.09131 0.963135C1.30307 0.855235 1.52739 0.812893 1.76514 0.793457C1.9973 0.774489 2.28253 0.775146 2.62451 0.775146H2.65015V0.625C2.65015 0.362665 2.86266 0.150146 3.125 0.150146C3.38734 0.150146 3.59985 0.362665 3.59985 0.625V0.775146H6.40015V0.625C6.40015 0.362665 6.61267 0.150146 6.875 0.150146C7.13734 0.150147 7.34985 0.362665 7.34985 0.625V0.775146H7.37549C7.71747 0.775146 8.0027 0.774489 8.23486 0.793457C8.47261 0.812893 8.69693 0.855235 8.90869 0.963135C9.23288 1.12845 9.49655 1.39212 9.66187 1.71631C9.76977 1.92807 9.81211 2.15239 9.83154 2.39014C9.85051 2.6223 9.84985 2.90753 9.84985 3.24951V7.37549Z" style="fill:var(--neutral-600)"/></svg>';
  /* Figma 1308:131596 Icon/Mono/Line/Alert/Warning 14×14 (Notification · Orange) */
  const SVG_WARN = '<span class="pfx"><svg class="ic-warn" width="14" height="14" viewBox="0 0 14 14" fill="none" shape-rendering="geometricPrecision" focusable="false" aria-hidden="true"><path d="M6.99983 0.84074C7.34751 0.84074 7.68977 0.929951 7.99275 1.10051C8.29568 1.27104 8.54898 1.51766 8.72932 1.81486L8.73274 1.81828L13.6973 10.1069L13.7042 10.1188C13.8808 10.4247 13.9749 10.7721 13.9759 11.1254C13.9769 11.4786 13.8842 11.8268 13.7093 12.1337C13.5344 12.4402 13.282 12.6965 12.9779 12.8754C12.6736 13.0543 12.3276 13.1501 11.9747 13.154H2.02498C1.67205 13.1501 1.32607 13.0543 1.0218 12.8754C0.71765 12.6965 0.465282 12.4402 0.290356 12.1337C0.11542 11.8268 0.0227777 11.4786 0.0237547 11.1254C0.024744 10.7721 0.11882 10.4247 0.295483 10.1188L0.302319 10.1069L5.26692 1.81828L5.27034 1.81486C5.45067 1.51766 5.70398 1.27104 6.00691 1.10051C6.30989 0.929951 6.65214 0.84074 6.99983 0.84074ZM6.99983 2.54289C6.9447 2.54289 6.89067 2.55696 6.8426 2.5839C6.79458 2.61094 6.75334 2.64965 6.72468 2.6967L1.76863 10.9699L1.73616 11.0468C1.72884 11.0738 1.72598 11.1023 1.7259 11.1305C1.72582 11.1862 1.73953 11.241 1.76692 11.2895C1.79473 11.3383 1.83641 11.3789 1.88484 11.4074C1.93322 11.4358 1.98766 11.4512 2.04377 11.4518H11.9559C12.012 11.4512 12.0664 11.4358 12.1148 11.4074C12.1632 11.3789 12.2049 11.3383 12.2327 11.2895C12.2601 11.241 12.2738 11.1862 12.2738 11.1305C12.2736 11.0744 12.2591 11.0185 12.231 10.9699H12.2293L7.27498 2.6967L7.22371 2.63347C7.20395 2.61431 7.18124 2.59752 7.15706 2.5839C7.10899 2.55696 7.05495 2.54289 6.99983 2.54289ZM7.00496 9.1071C7.47465 9.1071 7.85581 9.48853 7.85603 9.95817C7.85603 10.428 7.47478 10.8092 7.00496 10.8092H6.99983C6.53 10.8092 6.14875 10.428 6.14875 9.95817C6.14897 9.48853 6.53014 9.1071 6.99983 9.1071H7.00496ZM6.14875 7.61345V5.26872C6.14897 4.79908 6.53014 4.41764 6.99983 4.41764C7.46952 4.41764 7.85068 4.79908 7.8509 5.26872V7.61345C7.8509 8.08327 7.46965 8.46452 6.99983 8.46452C6.53 8.46452 6.14875 8.08327 6.14875 7.61345Z" style="fill:var(--orange-600)" transform="translate(0 .0026)"/></svg></span>';   /* Figma 1308:131596 Icon/Mono/Line/Alert/Warning 원본(내부 그림자 포함) */
  const SVG_CLR = '<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><circle cx="5" cy="5" r="5" style="fill:var(--neutral-300)"/><path d="M3.3 3.3l3.4 3.4M6.7 3.3L3.3 6.7" stroke="#fff" stroke-width="1.1" stroke-linecap="round"/></svg>';

  /* 기본값: 단계명이 일치하는 단계의 종료일 */
  const msDefDate = row => { if (!row.def) return null; const sr = st.rows.find(r => r.name === row.def) || [...st.rows].reverse().find(r => r.map.includes(row.def)); return sr ? sr.end : null; };
  const msDefPh = () => 'YYYY.MM.DD';   // 미입력은 항상 YYYY.MM.DD (기본값 날짜를 placeholder로 보여주지 않음)
  const msDefTitle = row => row.def ? `미설정 시 기본값: ${row.def} 단계 종료일` : '';

  const msNo = i => ms.rows[ms.tab].length - i;   // No: 내림차순 표기 (N … 1)
  /* Notification 아이콘: 소수점 좌표면 가장자리가 울퉁불퉁/흐려지므로 기기 픽셀에 맞춰 보정 */
  function snapWarn(){ document.querySelectorAll('.mnoti .ic-warn').forEach(ic => { ic.style.transform = ''; const r = ic.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
    const dx = Math.round(r.left*dpr)/dpr - r.left, dy = Math.round(r.top*dpr)/dpr - r.top; if (dx || dy) ic.style.transform = `translate(${dx}px,${dy}px)`; }); }
  window.addEventListener('resize', () => requestAnimationFrame(snapWarn));
  function msRowHTML(r, i){
    if (st.viewTab !== undefined && (isViewMs() || ms.na[ms.tab])) {
      const k = ms.tab, na = ms.na[k], chg = !na && monList.some(m => m.applied && m.row === r && m.tab === k), def = msDefDate(r);
      const sh = monShown(k), det = !na && !chg && !!sh && !sh.applied && sh.row === r;   // 노출 중인 감지 노티의 행만 Detected
      const dt = na ? '해당없음' : r.date ? fmt(r.date) : '-';
      return `<div class="mtr v ${chg?'chg':''} ${det?'det':''} ${na?'na':''}" data-mrow="${i}">
        <div class="c no"><span class="vt">${msNo(i)}</span></div>
        <div class="c"><span class="vt l ${r.name?'':'none'}" title="${esc(r.name)}">${r.name ? esc(r.name) : '-'}</span></div>
        <div class="c"><span class="vt ${na?'d':''} ${r.date||na?'':'none'}" title="${na ? '비대상: 적용하지 않음' : msDefTitle(r)}">${dt}</span></div>
      </div>`;
    }
    const k = ms.tab, on = ms.checked[k].has(r), act = ms.dp && ms.dp.i === i, err = ms.err === i;
    const chg = monList.some(m => m.applied && m.row === r && m.tab === k);
    const sh = monShown(k), det = !chg && !!sh && !sh.applied && sh.row === r;   // Monthly 감지: 현재 노출 중인 노티의 행만 Detected 음영 (대기 건은 표시 안 함)
    const dv = r.date ? fmt(r.date) : '';
    return `<div class="mtr ${on?'chk':''} ${chg?'chg':''} ${det?'det':''}" data-mrow="${i}">
      <div class="c" data-mhandle draggable="true" title="드래그해서 순서 변경"><span class="drag"></span></div>
      <div class="c">${cbHTML(on, `data-mcb="${i}"`, false, `${i+1}행 선택`)}</div>
      <div class="c no">${msNo(i)}</div>
      <div class="c" style="gap:6px"><input type="text" class="inp" data-mname="${i}" value="${esc(r.name)}" placeholder="${MS_TABS[k].ph}" maxlength="30" aria-label="${i+1}행 ${MS_TABS[k].name}"></div>
      <div class="c"><div class="mcell" data-mcell="${i}">
        <div class="mdate ${act?'active':''} ${err?'err':''} ${chg?'chg':''} ${det?'det':''}" title="${msDefTitle(r)}">
          <input type="text" data-mdate="${i}" value="${dv}" placeholder="${msDefPh(r)}" maxlength="10" inputmode="numeric" autocomplete="off" aria-label="${i+1}행 ${MS_TABS[k].date} (YYYY.MM.DD)${det?' · Monthly 변경 감지':''}"${det?` style="--n:${(dv || msDefPh(r)).length}"`:''}>${det?'<i class="ndot" aria-hidden="true"></i>':''}
          <button type="button" class="mclr ${r.date?'has':''}" data-mclr="${i}" aria-label="날짜 지우기">${SVG_CLR}</button>
          <button type="button" class="mcal" data-mcal="${i}" aria-label="달력 열기">${SVG_CAL}</button>
        </div>
        ${act ? msDpHTML() : ''}
      </div></div>
    </div>`;
  }

  function msDpHTML(){
    const dp = ms.dp, nav = (a,dir,l) => `<button type="button" class="dp-nav" data-mdp="${a}" aria-label="${l}"><svg class="${dir}" width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true"><path d="M7.55322 5.95337C7.74848 5.75811 7.74848 5.4416 7.55322 5.24634L4.35303 2.04614C4.15775 1.85108 3.84119 1.85095 3.646 2.04614L0.445801 5.24634C0.250799 5.44155 0.250799 5.75816 0.445801 5.95337C0.640998 6.14857 0.957554 6.14844 1.15283 5.95337L3.99951 3.10669L6.84619 5.95337C7.04145 6.14863 7.35796 6.14863 7.55322 5.95337Z" style="fill:var(--neutral-600)"/></svg></button>`;   /* Figma Icon/Mono/Line/Special/Chevron 8×8 */
    const caret = '<svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true" style="transform:scaleY(-1)"><path d="M4.37441 2.30031L6.77367 5.04101C7.05666 5.36428 6.82709 5.87035 6.39745 5.87035H1.60122C1.1717 5.87035 0.94209 5.3645 1.22486 5.04119L3.62184 2.30048C3.82099 2.07277 4.17515 2.07269 4.37441 2.30031Z" style="fill:var(--neutral-600)"/></svg>';   /* Figma Icon/Mono/Filled/Chevron/Up 8×8 (아래 방향) */
    const first = new Date(dp.y, dp.m, 1).getDay(), dim = new Date(dp.y, dp.m+1, 0).getDate();
    let cells = WD.map(w => `<span class="dp-wd">${w}</span>`).join('') + '<span class="dp-d empty"></span>'.repeat(first);
    for (let d=1; d<=dim; d++){
      const dt = new Date(dp.y, dp.m, d), wd = dt.getDay(), sel = dp.sel && dayKey(dp.sel) === dayKey(dt);
      cells += `<button type="button" class="dp-d ${wd===0||wd===6?'we':''} ${sel?'sel':''}" data-mdp="day" data-v="${d}"><span>${d}</span></button>`;
    }
    let pop = '';
    if (dp.pop === 'y') {
      const ys = Array.from({length:12}, (_,k) => dp.yp + k);
      pop = `<div class="dp-pop"><div class="dp-tt">${nav('yprev','l','이전 연도 목록')}<span class="t">${dp.y}년</span>${nav('ynext','r','다음 연도 목록')}</div>
        <div class="dp-pg">${ys.map(y => `<button type="button" class="dp-d big ${y===dp.y?'sel':''}" data-mdp="sety" data-v="${y}"><span>${y}</span></button>`).join('')}</div></div>`;
    } else if (dp.pop === 'm') {
      pop = `<div class="dp-pop"><div class="dp-tt">${nav('mprev','l','이전 연도')}<span class="t">${dp.y}년</span>${nav('mnext','r','다음 연도')}</div>
        <div class="dp-pg">${Array.from({length:12}, (_,m) => `<button type="button" class="dp-d big ${m===dp.m?'sel':''}" data-mdp="setm" data-v="${m}"><span>${m+1}월</span></button>`).join('')}</div></div>`;
    }
    return `<div class="dp ms-dp" data-msdp role="dialog" aria-label="${MS_TABS[ms.tab].date} 선택">
      <div class="dp-body"><div class="dp-cal">
        <div class="dp-tt">${nav('prev','l','이전 달')}<div class="dp-ym">
          <button type="button" class="dp-sel ${dp.pop==='y'?'on':''}" data-mdp="popy">${dp.y}년${caret}</button>
          <button type="button" class="dp-sel ${dp.pop==='m'?'on':''}" data-mdp="popm">${pad(dp.m+1)}월${caret}</button></div>${nav('next','r','다음 달')}</div>
        <div class="dp-grid">${cells}</div>
        ${pop}
      </div></div>
      <div class="dp-act"><button type="button" class="btn dp-btn" data-mdp="cancel">취소</button><button type="button" class="btn primary dp-btn" data-mdp="ok">확인</button></div>
    </div>`;
  }

  function msRender(){
    const el = $('#ms'), T = MS_TABS[ms.tab], rows = ms.rows[ms.tab], chk = ms.checked[ms.tab];
    const a = document.activeElement, keep = a && el.contains(a) && (a.dataset.mname || a.dataset.mdate) ? [a.dataset.mname ? 'mname' : 'mdate', a.dataset.mname || a.dataset.mdate, a.selectionStart, a.selectionEnd] : null;
    el.classList.toggle('open', ms.open);
    const hd = `<div class="acc-hd" data-macc role="button" tabindex="0" aria-expanded="${ms.open}" aria-controls="msBody">
        <div class="acc-tit"><span class="acc-tt"><span class="ic">${SVG_CLOCK}</span>주요 일정 관리</span>
          <span class="acc-sub"><i></i><span><em>Baseline/Open일자를 설정합니다.</em> (직책자 대시보드 반영)</span><i></i><span><em>미설정 시 기본값으로 적용됩니다.</em> (Baseline - 분석/설계 종료일, Open - 테스트단계 종료일)</span></span></div>
        <span class="acc-chev"><svg class="ac-pl" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M6.75 1.19934V5.24963H10.8003C11.2144 5.24963 11.5501 5.58556 11.5503 5.99963C11.5503 6.41385 11.2145 6.74963 10.8003 6.74963H6.75V10.7999C6.75 11.2141 6.41421 11.5499 6 11.5499C5.58592 11.5498 5.25 11.214 5.25 10.7999V6.74963H1.19971C0.785763 6.74932 0.449707 6.41365 0.449707 5.99963C0.449865 5.58575 0.785861 5.24995 1.19971 5.24963H5.25V1.19934C5.25032 0.785495 5.58612 0.449499 6 0.449341C6.41402 0.449341 6.74968 0.785397 6.75 1.19934Z" style="fill:var(--neutral-600)"/></svg><svg class="ac-mi" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M0.75 6.75H11.25C11.6642 6.75 12 6.41421 12 6C12 5.58579 11.6642 5.25 11.25 5.25H0.75C0.335786 5.25 0 5.58579 0 6C0 6.41421 0.335786 6.75 0.75 6.75Z" style="fill:var(--neutral-600)"/></svg></span></div>`;
    if (!ms.open) { el.innerHTML = hd; return; }
    const MV = st.viewTab !== undefined && isViewMs();
    const RO = MV || ms.na[ms.tab], NA = ms.na[ms.tab];
    const head = `<div class="mtr ${RO?'v':''} head">${RO?'':`<div class="c"></div><div class="c">${cbHTML(allState(chk.size, rows.length), 'data-mcball', !rows.length, '전체 선택')}</div>`}<div class="c">No</div><div class="c">${T.name}</div><div class="c">${T.date}</div></div>`;
    el.innerHTML = hd + `<div class="acc-bd" id="msBody">
      <div class="toolbar">
        <div class="rtabs">${Object.entries(MS_TABS).map(([k,t]) => `<span class="${ms.tab===k?'on':''}" data-mtab="${k}" role="tab" aria-selected="${ms.tab===k}">${t.tab}${monList && monList.some(m => m.tab===k && !m.applied && ms.rows[k].includes(m.row) && !(m.onlyChange && !m.row.date)) ? '<i class="mdot" title="Monthly 변경 감지 — 확인 필요"></i>' : ''}</span>`).join('')}</div>
        <label class="na-sw ${MV?'ro':''}" title="${MV ? '[편집] 후 변경할 수 있습니다' : '켜면 이 탭의 일정은 비활성화되고 적용되지 않습니다'}"><span>RM 비대상</span><button type="button" class="toggle ${NA?'on':''}" data-mna role="switch" aria-checked="${NA}" aria-label="${T.tab} 비대상" ${MV?'disabled':''}><i></i></button></label>
        <div class="btnset"><button type="button" class="btn" data-mact="add" ${NA?'disabled':''}>행 추가</button><button type="button" class="btn" data-mact="del" ${NA?'disabled':''}>행 삭제</button><button type="button" class="btn primary" data-mact="save">저장</button><button type="button" class="btn vedit" data-vedit>편집</button></div>
      </div>
      <div class="info"${NA?' role="status"':''}><ul><li><span class="bl"></span><p>${NA ? `이 프로젝트는 ${T.tab} 대상이 아닙니다. 아래 일정은 비활성화되며 직책자 대시보드·Monthly 감지에 적용되지 않습니다` : T.info}</p></li>${ms.tab === 'base' && !NA ? '<li><span class="bl"></span><p>각 Baseline은 합의 계획일 2개월 전부터 점검항목으로 도출되어 AI가 점검하고, PM To-Do로도 안내합니다.</p></li>' : ''}</ul></div>
      ${NA ? '' : monNotiHTML(ms.tab)}
      <div class="mtbl">${head}${rows.length ? rows.map(msRowHTML).join('') : '<div class="mempty">행 추가 버튼으로 일정을 등록하세요.</div>'}</div>
    </div>`;
    if (keep) { const n = el.querySelector(`[data-${keep[0]}="${keep[1]}"]`); if (n) { n.focus({preventScroll:true}); try { n.setSelectionRange(keep[2], keep[3]); } catch(_){} } }
    if (st.viewTab !== undefined) applyView();
    requestAnimationFrame(snapWarn);
  }
  /* Monthly 감지 Notification — 케이스: ① 값 변경(전→후 + [현재 값 유지]/[반영]) ② 미입력 항목 신규 보고(미입력→값 + [입력 안 함]/[입력])
     ③ 반영/입력 후(저장 안내 + [반영 취소]/[입력 취소]). 모든 케이스에 [원본 메일 보기]. 확정(View) 상태에서도 노출 — [반영]/[입력] 시 전체 편집 모드로 전환 */
  const MAIL_BTN = i => `<button type="button" class="ml" data-pact="mail" data-mi="${i}" aria-haspopup="dialog">원본 메일 보기<svg class="ol" width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M9.4375 7.02295C9.4375 6.67777 9.71732 6.39795 10.0625 6.39795C10.4074 6.39828 10.6875 6.67797 10.6875 7.02295V9.15918C10.6875 9.56428 10.5259 9.953 10.2395 10.2395C9.953 10.526 9.56437 10.6875 9.15918 10.6875H2.84082C2.43564 10.6875 2.047 10.526 1.7605 10.2395C1.474 9.95299 1.3125 9.56436 1.3125 9.15918V2.84082C1.3125 2.43564 1.474 2.04701 1.7605 1.7605C2.047 1.47399 2.43564 1.3125 2.84082 1.3125H4.97705C5.32213 1.31254 5.60193 1.59246 5.60205 1.9375C5.60201 2.28266 5.3222 2.5625 4.97705 2.5625H2.84082L2.78589 2.56738C2.73244 2.57803 2.6834 2.60518 2.64429 2.64429C2.5922 2.69638 2.5625 2.76714 2.5625 2.84082V9.15918C2.5625 9.23286 2.5922 9.30362 2.64429 9.35571C2.69638 9.4078 2.76717 9.4375 2.84082 9.4375H9.15918C9.23283 9.4375 9.30363 9.4078 9.35571 9.35571C9.39467 9.31668 9.42074 9.26742 9.4314 9.21411L9.4375 9.15918V7.02295Z"/><path d="M9.62055 1.49563C9.86463 1.25165 10.2603 1.25159 10.5043 1.49563C10.7483 1.73968 10.7483 2.13536 10.5043 2.37942L6.44184 6.44192C6.19777 6.68599 5.80213 6.68599 5.55805 6.44192C5.31398 6.19784 5.31398 5.80221 5.55805 5.55813L9.62055 1.49563Z"/><path d="M9.43848 4.85254V2.5625H7.14844C6.80326 2.5625 6.52344 2.28268 6.52344 1.9375C6.52344 1.59232 6.80326 1.3125 7.14844 1.3125H10.0635C10.4084 1.31275 10.6885 1.59248 10.6885 1.9375V4.85254C10.6883 5.19741 10.4083 5.47729 10.0635 5.47754C9.71841 5.47754 9.43865 5.19757 9.43848 4.85254Z"/></svg></button>`;   /* Figma Button text·primary + Icon/Mono/Line/Outlink (12×12 프레임 · 채움 패스 — 선 두께 깨짐 방지) */
  const MON_Q = {name:['변경된 단계명으로 반영할까요?','현재 기준일 유지','날짜 반영'], period:['변경된 날짜로 반영할까요?','현재 기준일 유지','날짜 반영'], date:['변경된 날짜로 반영할까요?','현재 기준일 유지','날짜 반영']};   /* [질문, 유지 버튼, 반영 버튼] — Figma 1651:1276154 '현재 기준일 유지' / '날짜 반영' */
  function monShown(tab){   // 영역(탭)별 현재 노출되는 Monthly 노티 1건
    if (!monList) return null;
    const live = monList.filter(m => m.tab === tab && monLive(m));
    return live.find(m => m.applied) || live[0] || null;
  }
  function monNotiHTML(tab){
    if (!monList) return '';
    /* 영역(탭)별 1건만 노출: 반영/입력 후 안내가 있으면 그것을, 없으면 첫 미처리 감지 건 → 처리(유지·저장·취소) 후 다음 건 노출 */
    const one = monShown(tab);
    return monList.map((m,i) => {
      if (m !== one) return '';
      const lbl = esc(monLbl(m)), a = esc(monA(m));
      if (m.applied) return `<div class="mnoti done" role="status"><span class="pfx"><svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><path d="M5.46115 0.19637C6.92837 -0.135128 8.46387 0.0165662 9.83786 0.628743C10.267 0.819962 10.4597 1.32239 10.2685 1.75155C10.0772 2.1804 9.57473 2.37337 9.14572 2.18221C8.10688 1.71936 6.94646 1.60518 5.83713 1.85579C4.72773 2.10645 3.72893 2.70873 2.98996 3.57332C2.25106 4.43789 1.8104 5.51807 1.73557 6.65291C1.66077 7.78776 1.95566 8.91684 2.57468 9.87093C3.19358 10.8247 4.10415 11.5532 5.17062 11.9473C6.23741 12.3415 7.40399 12.3808 8.4946 12.0584C9.58529 11.7359 10.5428 11.069 11.2238 10.158C11.8198 9.36082 12.1759 8.41349 12.2561 7.42708L12.2732 7.00325V6.43929C12.2735 5.96972 12.6546 5.58992 13.1242 5.58992C13.5939 5.58992 13.975 5.96972 13.9753 6.43929V7.00325C13.9745 8.50751 13.4866 9.97179 12.5859 11.1766C11.6852 12.3813 10.419 13.2623 8.97653 13.6888C7.53412 14.1152 5.99193 14.0648 4.58102 13.5435C3.17047 13.0223 1.96629 12.0586 1.14768 10.7972C0.328942 9.53527 -0.0604309 8.04111 0.0385442 6.54012C0.137656 5.03945 0.719143 3.61089 1.69626 2.46761C2.67341 1.32435 3.99424 0.528002 5.46115 0.19637ZM12.5227 1.50203C12.8547 1.16982 13.3935 1.17004 13.7258 1.50203C14.0578 1.83412 14.0577 2.37292 13.7258 2.70516L7.6008 8.83529C7.44129 8.99495 7.22493 9.08474 6.99924 9.0848C6.77362 9.0848 6.55721 8.99482 6.39768 8.83529L4.56052 6.99813C4.22833 6.66591 4.22831 6.12721 4.56052 5.795C4.89275 5.46317 5.43155 5.46294 5.76364 5.795L6.99924 7.0306L12.5227 1.50203Z"/></svg></span><p>${lbl}을 <b>${m.kind === 'period' ? a.replace(' ~ ', '~') : a}</b><span class="sb">로 ${m.wasNew ? '입력' : '반영'}했습니다.</span><span class="l2">${m.kind === 'period' ? '이후 단계 기준일 자동 조정 ' : ''}<b>저장</b>하면 변경 사유 입력 후 확정됩니다.</span></p>
        ${MAIL_BTN(i)}<div class="ma"><button type="button" class="btn" data-pact="undo" data-mi="${i}">${m.wasNew ? '입력 취소' : '반영 취소'}</button></div></div>`;
      const b = monB(m);
      if (b == null) return `<div class="mnoti new" role="alert">${SVG_WARN}<p>Monthly 보고에 ${lbl}이 새로 보고되었습니다.<span class="l2"><span class="mv"><em class="ni">미입력</em><i class="arw" aria-label="에서"><svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M7.8252 2.57515C8.05951 2.34084 8.44049 2.34084 8.6748 2.57515L11.6748 5.57515C11.9091 5.80946 11.9091 6.19044 11.6748 6.42476L8.6748 9.42476C8.44049 9.65907 8.05951 9.65907 7.8252 9.42476C7.59088 9.19045 7.59088 8.80946 7.8252 8.57515L9.7998 6.60054L0.75 6.60054C0.418629 6.60054 0.149414 6.33133 0.149414 5.99995C0.149414 5.66858 0.418629 5.39937 0.75 5.39937L9.7998 5.39937L7.8252 3.42476C7.59088 3.19044 7.59088 2.80946 7.8252 2.57515Z"/></svg></i><b>${a}</b></span><span class="mq">이 날짜로 입력할까요?</span></span></p>
        ${MAIL_BTN(i)}<div class="ma"><button type="button" class="btn" data-pact="keep" data-mi="${i}">입력 안 함</button><button type="button" class="btn primary" data-pact="apply" data-mi="${i}">날짜 입력</button></div></div>`;
      return `<div class="mnoti" role="alert">${SVG_WARN}<p>Monthly 보고에서 ${lbl} 변경이 <em class="hl">감지</em>되었습니다.<span class="l2"><span class="mv"><span class="ob">${m.kind === 'period' ? esc(b).replace(' ~ ', '~') : esc(b)}</span><i class="arw" aria-label="에서"><svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M7.8252 2.57515C8.05951 2.34084 8.44049 2.34084 8.6748 2.57515L11.6748 5.57515C11.9091 5.80946 11.9091 6.19044 11.6748 6.42476L8.6748 9.42476C8.44049 9.65907 8.05951 9.65907 7.8252 9.42476C7.59088 9.19045 7.59088 8.80946 7.8252 8.57515L9.7998 6.60054L0.75 6.60054C0.418629 6.60054 0.149414 6.33133 0.149414 5.99995C0.149414 5.66858 0.418629 5.39937 0.75 5.39937L9.7998 5.39937L7.8252 3.42476C7.59088 3.19044 7.59088 2.80946 7.8252 2.57515Z"/></svg></i><b>${m.kind === 'period' ? a.replace(' ~ ', '~') : a}</b></span><span class="mq">${MON_Q[m.kind][0]}</span></span></p>
        ${MAIL_BTN(i)}<div class="ma"><button type="button" class="btn" data-pact="keep" data-mi="${i}">${MON_Q[m.kind][1]}</button><button type="button" class="btn primary" data-pact="apply" data-mi="${i}">${MON_Q[m.kind][2]}</button></div></div>`;
    }).join('');
  }
  function msPendRender(){
    const el = $('#msPend'); if (!el) return;
    el.innerHTML = ''; return;   /* 띠배너 미사용 — Monthly 감지는 토스트로만 안내 */
    if (!monPend) { el.innerHTML = ''; return; }
    const m = monPend, c = m.ch;
    const val = `<span class="v">${esc(c.l)} ${c.b}<i>→</i><em>${c.a}</em></span>`;
    el.innerHTML = m.applied
      ? `<div class="mpend done" role="status"><span class="pk">반영됨 · 미저장</span>
          <p class="pt">${val} — 아래 <b>Open 일자 관리</b>에 반영했어요. 확인 후 <b>[저장]</b>하면 변경 사유를 입력하고 확정합니다.</p>
          <div class="bs"><button type="button" class="btn" data-pact="undo">되돌리기</button></div></div>`
      : `<div class="mpend" role="status"><span class="pk">Monthly 감지</span>
          <p class="pt"><b>${esc(m.src)}</b>에서 일정 변경이 감지됐어요. ${val}</p>
          <div class="bs"><button type="button" class="btn" data-pact="hist">변경이력</button><button type="button" class="btn primary" data-pact="apply">반영하기</button></div></div>`;
  }

  /* 단계 기준일이 바뀌면 기본값 placeholder 갱신 (입력 포커스 유지 위해 재렌더 없이 속성만 교체) */
  function msSync(){
    if (!msReady || !ms.open) return;
    ms.rows[ms.tab].forEach((r,i) => { const n = document.querySelector(`#ms [data-mdate="${i}"]`); if (n) n.placeholder = msDefPh(r); });
  }

  function msOpenDp(i){
    const r = ms.rows[ms.tab][i], base = r.date || msDefDate(r) || new Date();
    ms.dp = {i, sel: r.date || null, y: base.getFullYear(), m: base.getMonth(), pop: null, yp: base.getFullYear() - 5};
    ms.err = null;
  }
  /* 직접 입력 확정: 빈 값 → 미설정(기본값), 유효 → 저장, 그 외 → 오류 표시 */
  function msCommitTyped(i, v){
    const r = ms.rows[ms.tab][i]; if (!r) return;
    if (!v) { r.date = null; ms.err = null; return; }
    const d = parseD(v);
    if (d) { r.date = d; ms.err = null; } else { ms.err = i; toast('warn', '날짜 형식을 확인해주세요. (YYYY.MM.DD)'); }
  }

  $('#ms').addEventListener('click', e => {
    e.msInside = true;   // 재렌더로 target 이 분리돼도 바깥 클릭 판정에서 제외
    const t = e.target;
    if (t.closest('[data-macc]')) { ms.open = !ms.open; ms.dp = null; return msRender(); }
    const tab = t.closest('[data-mtab]');
    if (tab) { if (ms.tab !== tab.dataset.mtab) { ms.tab = tab.dataset.mtab; ms.dp = null; ms.err = null; } return msRender(); }
    const dpb = t.closest('[data-mdp]');
    if (dpb) {
      const dp = ms.dp, a = dpb.dataset.mdp, v = +dpb.dataset.v;
      if (a==='prev' || a==='next') { const d = new Date(dp.y, dp.m + (a==='prev'?-1:1), 1); dp.y = d.getFullYear(); dp.m = d.getMonth(); }
      else if (a==='popy') { dp.pop = dp.pop==='y' ? null : 'y'; dp.yp = dp.y - 5; }
      else if (a==='popm') dp.pop = dp.pop==='m' ? null : 'm';
      else if (a==='yprev' || a==='ynext') dp.yp += a==='yprev' ? -12 : 12;
      else if (a==='mprev' || a==='mnext') dp.y += a==='mprev' ? -1 : 1;
      else if (a==='sety') { dp.y = v; dp.pop = null; }
      else if (a==='setm') { dp.m = v; dp.pop = null; }
      else if (a==='day') dp.sel = new Date(dp.y, dp.m, v);
      else if (a==='cancel') ms.dp = null;
      else if (a==='ok') { if (dp.sel) ms.rows[ms.tab][dp.i].date = dp.sel; ms.err = null; ms.dp = null; }
      return msRender();
    }
    if (t.closest('[data-msdp]')) return;
    const cal = t.closest('[data-mcal]');
    if (cal) { const i = +cal.dataset.mcal; if (ms.dp && ms.dp.i === i) ms.dp = null; else msOpenDp(i); return msRender(); }
    const clr = t.closest('[data-mclr]');
    if (clr) { const i = +clr.dataset.mclr; ms.rows[ms.tab][i].date = null; ms.err = null; ms.dp = null; return msRender(); }
    const din = t.closest('[data-mdate]');
    if (din) { const i = +din.dataset.mdate; if (!ms.dp || ms.dp.i !== i) { msOpenDp(i); msRender(); } return; }
    const cb = t.closest('[data-mcb]');
    if (cb) { const r = ms.rows[ms.tab][+cb.dataset.mcb], c = ms.checked[ms.tab]; c.has(r) ? c.delete(r) : c.add(r); ms.dp = null; return msRender(); }
    if (t.closest('[data-mcball]')) { const rows = ms.rows[ms.tab], c = ms.checked[ms.tab]; if (c.size === rows.length) c.clear(); else rows.forEach(r => c.add(r)); return msRender(); }
    if (t.closest('[data-mna]')) {   // 비대상 토글 (편집 모드에서만) — [저장] 시 변경 이력 기록
      if (isViewMs()) return;
      const k = ms.tab; ms.na[k] = !ms.na[k]; ms.dp = null; ms.err = null; ms.checked[k].clear();
      if (ms.na[k]) monList.forEach(m => { if (m.tab === k && m.applied) { m.row.date = m.prev; m.applied = false; } });   // 반영 중이던 Monthly 값은 되돌림
      toast('ok', ms.na[k] ? `${MS_TABS[k].tab}을 비대상으로 설정했습니다. [저장]하면 변경 이력에 기록됩니다.` : `${MS_TABS[k].tab}을 다시 대상으로 설정했습니다. [저장]하면 변경 이력에 기록됩니다.`);
      return msRender();
    }
    const act = t.closest('[data-mact]');
    if (act) {
      const k = ms.tab, rows = ms.rows[k], c = ms.checked[k]; ms.dp = null;
      if (ms.na[k] && (act.dataset.mact === 'add' || act.dataset.mact === 'del')) return;
      if (act.dataset.mact === 'add') {
        rows.push({name: k==='open' ? `${rows.length+1}차 Open` : '', date:null, def:null});
        msRender(); const n = $(`#ms [data-mname="${rows.length-1}"]`); if (n) { n.focus(); n.select(); } return;
      }
      if (act.dataset.mact === 'del') {
        if (!c.size) { toast('warn', '삭제할 행을 선택해주세요.'); return; }
        ms.rows[k] = rows.filter(r => !c.has(r)); c.clear(); ms.err = null;
        return msRender();
      }
      if (act.dataset.mact === 'save') {
        for (const kk of ['base','open']) { if (ms.na[kk]) continue; const empty = ms.rows[kk].findIndex(r => !r.name.trim());
          if (empty >= 0) { ms.tab = kk; toast('warn', `${MS_TABS[kk].tab} ${empty+1}행의 ${MS_TABS[kk].name}을(를) 입력해주세요.`); msRender(); const n = $(`#ms [data-mname="${empty}"]`); if (n) n.focus(); return; } }
        if (ms.err !== null) { toast('warn', '날짜 형식을 확인해주세요. (YYYY.MM.DD)'); return; }
        msRender();
        return cfOpen({ms:['base','open']}, n => { enterSavedView('ms'); toast('ok', `주요 일정(Baseline·Open)이 저장되었습니다.${n ? ` (변경 ${n}건 기록)` : ''}`); });
      }
    }
    if (ms.dp) { ms.dp = null; msRender(); }
  });
  $('#ms').addEventListener('keydown', e => {
    if (e.target.closest('[data-macc]') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); ms.open = !ms.open; ms.dp = null; msRender(); $('#ms [data-macc]').focus(); return; }
    const din = e.target.closest('[data-mdate]');
    if (din && e.key === 'Enter') { e.preventDefault(); msCommitTyped(+din.dataset.mdate, din.value); ms.dp = null; msRender(); return; }
    if (e.key === 'Escape' && ms.dp) { ms.dp = null; msRender(); }
  });
  $('#ms').addEventListener('input', e => {
    const nm = e.target.dataset.mname, dt = e.target.dataset.mdate;
    if (nm !== undefined) ms.rows[ms.tab][+nm].name = e.target.value;
    if (dt !== undefined) {
      const v = maskD(e.target.value); e.target.value = v;
      const d = parseD(v);
      if (d && ms.dp && ms.dp.i === +dt) { ms.dp.sel = d; ms.dp.y = d.getFullYear(); ms.dp.m = d.getMonth(); const dp = ms.rows[ms.tab][+dt]; dp.date = d; ms.err = null; msRender(); }
    }
  });
  $('#ms').addEventListener('focusout', e => {
    const din = e.target.dataset && e.target.dataset.mdate;
    if (din === undefined) return;
    const i = +din, r = ms.rows[ms.tab][i], v = e.target.value;
    if (r && v !== (r.date ? fmt(r.date) : '')) { msCommitTyped(i, v); setTimeout(msRender, 0); }
  });
  /* 바깥 클릭 시 DatePicker 닫기 */
  document.addEventListener('click', e => { if (ms.dp && !e.msInside) { ms.dp = null; msRender(); } });
  /* 드래그 앤 드롭 순서 변경 (핸들) */
  $('#ms').addEventListener('dragstart', e => {
    const h = e.target.closest && e.target.closest('[data-mhandle]'); if (!h) return;
    const row = h.closest('[data-mrow]'); ms.dragFrom = +row.dataset.mrow; ms.dp = null;
    row.classList.add('drag-src'); e.dataTransfer.effectAllowed = 'move';
    try { e.dataTransfer.setData('text/plain', String(ms.dragFrom)); e.dataTransfer.setDragImage(row, 14, 18); } catch(_){}
  });
  const msClearDrop = () => document.querySelectorAll('#ms .drop-before,#ms .drop-after').forEach(n => n.classList.remove('drop-before','drop-after'));
  $('#ms').addEventListener('dragover', e => {
    if (ms.dragFrom === null) return;
    const row = e.target.closest('[data-mrow]'); if (!row) return;
    e.preventDefault(); msClearDrop();
    const b = row.getBoundingClientRect(); row.classList.add(e.clientY < b.top + b.height/2 ? 'drop-before' : 'drop-after');
  });
  $('#ms').addEventListener('drop', e => {
    if (ms.dragFrom === null) return;
    const row = e.target.closest('[data-mrow]'); if (!row) return;
    e.preventDefault();
    const b = row.getBoundingClientRect(); let to = +row.dataset.mrow + (e.clientY < b.top + b.height/2 ? 0 : 1);
    const rows = ms.rows[ms.tab], from = ms.dragFrom;
    if (to !== from && to !== from + 1) { const [m] = rows.splice(from, 1); rows.splice(to > from ? to - 1 : to, 0, m); }
    ms.dragFrom = null; msRender();
  });
  $('#ms').addEventListener('dragend', () => { if (ms.dragFrom !== null) { ms.dragFrom = null; msRender(); } });


  /* ---------- 변경 이력 · 설정 확정 (팝업, Figma 919:593249) ----------
     [저장] → 직전 저장본과 비교 → 변경이 있으면 '설정 확정・변경 내용 확인' 팝업(변경 사유 필수) → [변경 확정] 시 하나의 변경 세트로 기록.
     [변경이력] → '변경 이력' 팝업: 유형 탭(전체·단계기간·Baseline·Open·점검항목) · 세트 선택 시 개별 변경 내역 + 변경 사유 펼침.
     모달은 한 화면에 1개만 노출 (열 때 다른 모달·드롭다운·달력은 닫음) */
  const HIST_ME = {name:'김도윤', role:'PM', dept:'스마트팩토리사업팀'};
  const HIST_U2 = {name:'이서연', role:'PMO', dept:'PMO팀'}, HIST_U3 = {name:'박준호', role:'PL', dept:'스마트팩토리사업팀'};
  const byTxt = u => `${u.name} (${u.role}/${u.dept})`;
  /* 변경 유형 Tag: [라벨, 색상 클래스] */
  const HT = {period:['단계기간','k-period'], base:['Baseline','k-base'], open:['Open','k-open'], item:['점검항목','k-item']};
  const HT_TABS = [['all','전체'], ...Object.entries(HT).map(([k,v]) => [k, v[0]])];
  /* 세트 구분 Tag */
  const HK = {change:['변경','chg'], monthly:['Monthly 감지반영','mon'], init:['초기 세팅','ini']};
  const HI = {
    map:'<path transform="translate(0 2)" d="M2.89941 0C3.10928 0 3.28027 0.170015 3.28027 0.379883C3.28027 0.589751 3.10928 0.759766 2.89941 0.759766H2.17969C1.80315 0.759817 1.44204 0.909526 1.17578 1.17578C0.909526 1.44204 0.759817 1.80315 0.759766 2.17969C0.759766 2.5562 0.909602 2.91731 1.17578 3.18359C1.44204 3.44985 1.80315 3.59956 2.17969 3.59961H2.89941C3.10915 3.59961 3.28006 3.7698 3.28027 3.97949C3.28027 4.18936 3.10928 4.36035 2.89941 4.36035H2.17969C1.60172 4.3603 1.04743 4.13028 0.638672 3.72168C0.229843 3.31285 0 2.75786 0 2.17969C5.1709e-05 1.60159 0.229889 1.04746 0.638672 0.638672C1.04746 0.229889 1.60159 5.1709e-05 2.17969 0H2.89941ZM5.78027 0C6.35827 0.000129366 6.91355 0.229958 7.32227 0.638672C7.73074 1.04741 7.96089 1.60182 7.96094 2.17969C7.96094 2.75774 7.73094 3.31287 7.32227 3.72168C6.91356 4.13037 6.35825 4.36022 5.78027 4.36035H5.06055C4.85068 4.36035 4.68066 4.18936 4.68066 3.97949C4.68088 3.7698 4.85081 3.59961 5.06055 3.59961H5.78027C6.15669 3.59948 6.518 3.44976 6.78418 3.18359C7.05033 2.91732 7.2002 2.55618 7.2002 2.17969C7.20014 1.80327 7.05028 1.44201 6.78418 1.17578C6.51802 0.909741 6.15659 0.759895 5.78027 0.759766H5.06055C4.85068 0.759766 4.68066 0.589751 4.68066 0.379883C4.68066 0.170015 4.85068 0 5.06055 0H5.78027ZM5.41992 1.7998C5.62971 1.7998 5.79967 1.96993 5.7998 2.17969C5.7998 2.38956 5.62979 2.55957 5.41992 2.55957H2.54004C2.33017 2.55957 2.16016 2.38956 2.16016 2.17969C2.16029 1.96993 2.33025 1.7998 2.54004 1.7998H5.41992Z"/>',
    date:'<path d="M7.12012 3.87988H0.879883V5.90039C0.879883 6.18619 0.880552 6.37783 0.892578 6.52539C0.904256 6.66832 0.924673 6.73679 0.947266 6.78125C1.00671 6.89791 1.10209 6.99329 1.21875 7.05273C1.26321 7.07533 1.33168 7.09574 1.47461 7.10742C1.62217 7.11945 1.81381 7.12012 2.09961 7.12012H5.90039C6.18619 7.12012 6.37783 7.11945 6.52539 7.10742C6.66832 7.09574 6.73679 7.07533 6.78125 7.05273C6.89791 6.99329 6.99329 6.89791 7.05273 6.78125C7.07533 6.73679 7.09574 6.66832 7.10742 6.52539C7.11945 6.37783 7.12012 6.18618 7.12012 5.90039V3.87988ZM5.12012 2V1.37988H2.87988V2C2.87988 2.20987 2.70987 2.37988 2.5 2.37988C2.29013 2.37988 2.12012 2.20987 2.12012 2V1.37988H2.09961C1.81381 1.37988 1.62217 1.38055 1.47461 1.39258C1.33168 1.40426 1.26321 1.42467 1.21875 1.44727C1.10209 1.50671 1.00671 1.60209 0.947266 1.71875C0.924673 1.76321 0.904256 1.83168 0.892578 1.97461C0.880552 2.12217 0.879883 2.31381 0.879883 2.59961V3.12012H7.12012V2.59961C7.12012 2.31381 7.11945 2.12217 7.10742 1.97461C7.09574 1.83168 7.07533 1.76321 7.05273 1.71875C6.99329 1.60209 6.89791 1.50671 6.78125 1.44727C6.73679 1.42467 6.66832 1.40426 6.52539 1.39258C6.37783 1.38055 6.18619 1.37988 5.90039 1.37988H5.87988V2C5.87988 2.20987 5.70987 2.37988 5.5 2.37988C5.29013 2.37988 5.12012 2.20987 5.12012 2ZM7.87988 5.90039C7.87988 6.17397 7.88041 6.40216 7.86523 6.58789C7.84969 6.77809 7.81581 6.95754 7.72949 7.12695C7.59724 7.38631 7.38631 7.59724 7.12695 7.72949C6.95754 7.81581 6.77809 7.84969 6.58789 7.86523C6.40216 7.88041 6.17397 7.87988 5.90039 7.87988H2.09961C1.82603 7.87988 1.59784 7.88041 1.41211 7.86523C1.22191 7.84969 1.04246 7.81581 0.873047 7.72949C0.613695 7.59724 0.402759 7.38631 0.270508 7.12695C0.184188 6.95754 0.150315 6.77809 0.134766 6.58789C0.119591 6.40216 0.120117 6.17397 0.120117 5.90039V2.59961C0.120117 2.32603 0.119591 2.09784 0.134766 1.91211C0.150315 1.72191 0.184188 1.54246 0.270508 1.37305C0.402759 1.11369 0.613694 0.902759 0.873047 0.770508C1.04246 0.684188 1.22191 0.650315 1.41211 0.634766C1.59784 0.619591 1.82603 0.620117 2.09961 0.620117H2.12012V0.5C2.12012 0.290132 2.29013 0.120117 2.5 0.120117C2.70987 0.120117 2.87988 0.290132 2.87988 0.5V0.620117H5.12012V0.5C5.12012 0.290132 5.29013 0.120117 5.5 0.120117C5.70987 0.120117 5.87988 0.290132 5.87988 0.5V0.620117H5.90039C6.17397 0.620117 6.40216 0.619591 6.58789 0.634766C6.77809 0.650315 6.95754 0.684188 7.12695 0.770508C7.38631 0.902759 7.59724 1.11369 7.72949 1.37305C7.81581 1.54246 7.84969 1.72191 7.86523 1.91211C7.88041 2.09784 7.87988 2.32603 7.87988 2.59961V5.90039Z"/>',
    name:'<path transform="translate(-.02 .044)" fill-rule="evenodd" clip-rule="evenodd" d="M6.15112 0C6.65205 9.88931e-05 7.13287 0.19945 7.48706 0.553711C7.84109 0.907973 8.03973 1.38879 8.0398 1.88965C8.03972 2.39052 7.84111 2.87133 7.48706 3.22559L7.48218 3.22949L3.49097 7.09473C3.44306 7.14111 3.38279 7.1742 3.31812 7.19043L0.472413 7.90137C0.343041 7.93362 0.206386 7.896 0.112061 7.80176C0.0176775 7.70738 -0.020891 7.56992 0.0114756 7.44043L0.72339 4.59473L0.762452 4.49707C0.780004 4.46664 0.802406 4.43874 0.827882 4.41406L4.81909 0.548828C5.17294 0.197272 5.65217 0 6.15112 0ZM1.43433 4.88379L0.902101 7.01074L3.03394 6.47754L5.9021 3.70117C5.87175 3.68461 5.84199 3.6651 5.81616 3.63965L4.28198 2.12695L1.43433 4.88379ZM6.15112 0.759766C5.85179 0.759766 5.56404 0.879168 5.3523 1.09082L5.34839 1.09473L4.82788 1.59766L6.35034 3.09863C6.38044 3.12836 6.40257 3.16342 6.42066 3.19922L6.95386 2.68359C7.16262 2.47231 7.27995 2.1869 7.28003 1.88965C7.27996 1.59016 7.16068 1.30257 6.94898 1.09082C6.73731 0.879189 6.45037 0.759865 6.15112 0.759766Z"/>',
    order:'<path d="M2.13951 0.0996093C2.25282 0.0996711 2.36156 0.148207 2.43737 0.232422L4.00963 1.98047C4.15704 2.14465 4.14332 2.39724 3.97936 2.54492C3.81524 2.69245 3.56267 2.67946 3.41491 2.51562L2.53991 1.54297V7.5C2.53991 7.72067 2.36107 7.9 2.14049 7.90039C1.91958 7.90039 1.7401 7.72091 1.7401 7.5V1.54395L0.868031 2.51465C0.720466 2.67893 0.466955 2.69236 0.302601 2.54492C0.138665 2.39729 0.124959 2.14469 0.272327 1.98047L1.84264 0.232422C1.91835 0.148349 2.02637 0.0997789 2.13951 0.0996093Z"/><path d="M5.85826 0.0996093C6.07884 0.100004 6.25768 0.27933 6.25768 0.5V6.45703L7.13268 5.48437C7.28044 5.32054 7.53302 5.30755 7.69713 5.45508C7.8611 5.60276 7.87481 5.85535 7.72741 6.01953L6.15514 7.76758C6.07933 7.85179 5.97059 7.90033 5.85729 7.90039C5.74415 7.90022 5.63613 7.85165 5.56041 7.76758L3.9901 6.01953C3.84273 5.85531 3.85644 5.60271 4.02037 5.45508C4.18473 5.30764 4.43824 5.32107 4.5858 5.48535L5.45787 6.45605V0.5C5.45787 0.279086 5.63735 0.0996093 5.85826 0.0996093Z"/>',
    common:'<g transform="translate(.284 .284)"><path d="M3.71582 0.759766C3.66559 0.759766 3.61579 0.772781 3.57227 0.797852L3.57129 0.798828L0.805664 2.38184L3.57129 3.96582L3.57227 3.9668C3.61583 3.99193 3.66552 4.00488 3.71582 4.00488C3.7659 4.00483 3.81499 3.99177 3.8584 3.9668L3.86035 3.96582L6.62402 2.38184L3.86035 0.798828L3.8584 0.797852C3.81503 0.772941 3.76583 0.759816 3.71582 0.759766ZM7.43164 2.38281C7.43159 2.5088 7.39737 2.63233 7.33398 2.74121C7.27074 2.84974 7.17943 2.93879 7.07031 3.00098L7.07129 3.00195L4.23828 4.62402C4.07926 4.71583 3.89944 4.76557 3.71582 4.76562C3.53243 4.76562 3.35226 4.71653 3.19336 4.625V4.62598L0.362305 3.00195L0.361328 3.00293C0.251646 2.94072 0.160166 2.85016 0.0966797 2.74121C0.0491725 2.65955 0.0182278 2.5696 0.00585938 2.47656L0 2.38281L0.00585938 2.28809C0.018279 2.19507 0.0491389 2.10506 0.0966797 2.02344L0.149414 1.94531C0.207046 1.871 0.278975 1.8084 0.361328 1.76172H0.362305L3.19238 0.140625V0.139648C3.35141 0.0479107 3.53222 0 3.71582 0C3.89945 5.052e-05 4.08023 0.0478323 4.23926 0.139648L4.23828 0.140625L7.06934 1.76172C7.15164 1.80836 7.22363 1.87107 7.28125 1.94531L7.33398 2.02344L7.37598 2.10742C7.41229 2.19428 7.43164 2.28805 7.43164 2.38281Z"/><path d="M7.43164 5.04883C7.43164 5.175 7.39751 5.29918 7.33398 5.4082C7.27072 5.51678 7.17949 5.60578 7.07031 5.66797L4.23828 7.29102C4.07929 7.38277 3.89938 7.43159 3.71582 7.43164C3.5322 7.43164 3.35142 7.38375 3.19238 7.29199V7.29102L0.362305 5.66894C0.252523 5.60673 0.160208 5.51723 0.0966797 5.4082C0.0332235 5.29922 0 5.17494 0 5.04883C6.66542e-05 4.92291 0.0333492 4.79926 0.0966797 4.69043L0.149414 4.6123C0.207039 4.53794 0.278958 4.47542 0.361328 4.42871L0.362305 4.42773L0.862305 4.14648C1.04514 4.04349 1.27687 4.10819 1.37988 4.29102C1.48289 4.47387 1.4182 4.70559 1.23535 4.80859L0.806641 5.04883L3.57129 6.63281L3.57227 6.63379C3.6158 6.65888 3.66558 6.67187 3.71582 6.67187C3.76585 6.67182 3.81502 6.65872 3.8584 6.63379L3.86035 6.63281L6.62305 5.04883L6.19531 4.80859C6.01273 4.70553 5.94794 4.47375 6.05078 4.29102C6.15374 4.10825 6.38555 4.04368 6.56836 4.14648L7.06836 4.42773L7.06934 4.42871C7.15171 4.47539 7.22361 4.53797 7.28125 4.6123L7.33398 4.69043L7.37598 4.77441C7.41216 4.86108 7.43159 4.95429 7.43164 5.04883Z"/></g>',
    item:'<g transform="translate(.66 -.08)"><path d="M4.08984 2.58984H5.38281L4.08984 1.29688V2.58984ZM6.67969 7.04004C6.67965 7.33703 6.56157 7.62203 6.35156 7.83203C6.14154 8.04193 5.8565 8.16016 5.55957 8.16016H1.12012C0.823167 8.16016 0.538147 8.04195 0.328125 7.83203C0.118121 7.62203 4.12908e-05 7.33703 0 7.04004V1.12012C0 0.823075 0.118084 0.538166 0.328125 0.328125C0.538166 0.118084 0.823075 0 1.12012 0H3.70996L3.78418 0.00683594C3.85732 0.0214036 3.92501 0.0578177 3.97852 0.111328L6.56836 2.70117C6.63959 2.7724 6.67965 2.869 6.67969 2.96973V7.04004ZM0.759766 7.04004C0.759807 7.13546 0.797758 7.22745 0.865234 7.29492C0.932729 7.36231 1.02473 7.39941 1.12012 7.39941H5.55957C5.65494 7.39941 5.74696 7.36229 5.81445 7.29492C5.88193 7.22745 5.91988 7.13546 5.91992 7.04004V3.34961H3.70996C3.50009 3.34961 3.33008 3.17959 3.33008 2.96973V0.759766H1.12012C1.02464 0.759766 0.932747 0.797721 0.865234 0.865234C0.797721 0.932747 0.759766 1.02464 0.759766 1.12012V7.04004Z"/><path d="M4.18496 4.17733C4.33563 4.03123 4.57695 4.03448 4.72305 4.18514C4.869 4.33579 4.86479 4.57619 4.71426 4.72225L3.18789 6.20272C3.04058 6.34535 2.80692 6.34529 2.65957 6.20272L1.96523 5.52987C1.81463 5.38377 1.81134 5.14341 1.95742 4.99276C2.1035 4.84218 2.34388 4.83798 2.49453 4.98397L2.92324 5.39999L4.18496 4.17733Z"/></g>'};
  /* 변경 유형 Tag 아이콘 — Figma 1144:755083 원본 패스 (inner-shadow 필터 제거 · currentColor 채움) */
  const HI2 = {
    period: '<path d="M7.12012 3.87988H0.879883V5.90039C0.879883 6.18619 0.880552 6.37783 0.892578 6.52539C0.904256 6.66832 0.924673 6.73679 0.947266 6.78125C1.00671 6.89791 1.10209 6.99329 1.21875 7.05273C1.26321 7.07533 1.33168 7.09574 1.47461 7.10742C1.62217 7.11945 1.81381 7.12012 2.09961 7.12012H5.90039C6.18619 7.12012 6.37783 7.11945 6.52539 7.10742C6.66832 7.09574 6.73679 7.07533 6.78125 7.05273C6.89791 6.99329 6.99329 6.89791 7.05273 6.78125C7.07533 6.73679 7.09574 6.66832 7.10742 6.52539C7.11945 6.37783 7.12012 6.18618 7.12012 5.90039V3.87988ZM5.12012 2V1.37988H2.87988V2C2.87988 2.20987 2.70987 2.37988 2.5 2.37988C2.29013 2.37988 2.12012 2.20987 2.12012 2V1.37988H2.09961C1.81381 1.37988 1.62217 1.38055 1.47461 1.39258C1.33168 1.40426 1.26321 1.42467 1.21875 1.44727C1.10209 1.50671 1.00671 1.60209 0.947266 1.71875C0.924673 1.76321 0.904256 1.83168 0.892578 1.97461C0.880552 2.12217 0.879883 2.31381 0.879883 2.59961V3.12012H7.12012V2.59961C7.12012 2.31381 7.11945 2.12217 7.10742 1.97461C7.09574 1.83168 7.07533 1.76321 7.05273 1.71875C6.99329 1.60209 6.89791 1.50671 6.78125 1.44727C6.73679 1.42467 6.66832 1.40426 6.52539 1.39258C6.37783 1.38055 6.18619 1.37988 5.90039 1.37988H5.87988V2C5.87988 2.20987 5.70987 2.37988 5.5 2.37988C5.29013 2.37988 5.12012 2.20987 5.12012 2ZM7.87988 5.90039C7.87988 6.17397 7.88041 6.40216 7.86523 6.58789C7.84969 6.77809 7.81581 6.95754 7.72949 7.12695C7.59724 7.38631 7.38631 7.59724 7.12695 7.72949C6.95754 7.81581 6.77809 7.84969 6.58789 7.86523C6.40216 7.88041 6.17397 7.87988 5.90039 7.87988H2.09961C1.82603 7.87988 1.59784 7.88041 1.41211 7.86523C1.22191 7.84969 1.04246 7.81581 0.873047 7.72949C0.613695 7.59724 0.402759 7.38631 0.270508 7.12695C0.184188 6.95754 0.150315 6.77809 0.134766 6.58789C0.119591 6.40216 0.120117 6.17397 0.120117 5.90039V2.59961C0.120117 2.32603 0.119591 2.09784 0.134766 1.91211C0.150315 1.72191 0.184188 1.54246 0.270508 1.37305C0.402759 1.11369 0.613694 0.902759 0.873047 0.770508C1.04246 0.684188 1.22191 0.650315 1.41211 0.634766C1.59784 0.619591 1.82603 0.620117 2.09961 0.620117H2.12012V0.5C2.12012 0.290132 2.29013 0.120117 2.5 0.120117C2.70987 0.120117 2.87988 0.290132 2.87988 0.5V0.620117H5.12012V0.5C5.12012 0.290132 5.29013 0.120117 5.5 0.120117C5.70987 0.120117 5.87988 0.290132 5.87988 0.5V0.620117H5.90039C6.17397 0.620117 6.40216 0.619591 6.58789 0.634766C6.77809 0.650315 6.95754 0.684188 7.12695 0.770508C7.38631 0.902759 7.59724 1.11369 7.72949 1.37305C7.81581 1.54246 7.84969 1.72191 7.86523 1.91211C7.88041 2.09784 7.87988 2.32603 7.87988 2.59961V5.90039Z"/>',
    item: '<path transform="translate(0 1.8)" d="M2.91992 0C3.14084 0 3.32031 0.179477 3.32031 0.400391C3.32031 0.621305 3.14084 0.800781 2.91992 0.800781H2.2002C1.82896 0.800833 1.47247 0.947456 1.20996 1.20996C0.947456 1.47247 0.800833 1.82896 0.800781 2.2002C0.800781 2.57141 0.947532 2.9279 1.20996 3.19043C1.47247 3.45293 1.82896 3.60053 2.2002 3.60059H2.91992C3.14071 3.60059 3.3201 3.77927 3.32031 4C3.32031 4.22091 3.14084 4.40039 2.91992 4.40039H2.2002C1.61679 4.40034 1.05707 4.16839 0.644531 3.75586C0.232073 3.3433 0 2.78358 0 2.2002C5.16971e-05 1.61679 0.231997 1.05707 0.644531 0.644531C1.05707 0.231997 1.61679 5.16971e-05 2.2002 0H2.91992ZM5.80078 0C6.38397 0.000129473 6.944 0.232213 7.35645 0.644531C7.76883 1.05704 8.00093 1.6169 8.00098 2.2002C8.00098 2.78356 7.76887 3.3433 7.35645 3.75586C6.94398 4.1683 6.38406 4.40026 5.80078 4.40039H5.08105C4.86014 4.40039 4.68066 4.22091 4.68066 4C4.68087 3.77927 4.86027 3.60059 5.08105 3.60059H5.80078C6.17189 3.60046 6.52858 3.45284 6.79102 3.19043C7.05341 2.9279 7.20117 2.57138 7.20117 2.2002C7.20112 1.82908 7.05337 1.47244 6.79102 1.20996C6.5286 0.947672 6.1718 0.80091 5.80078 0.800781H5.08105C4.86014 0.800781 4.68066 0.621305 4.68066 0.400391C4.68066 0.179477 4.86014 0 5.08105 0H5.80078ZM5.44043 1.7998C5.66126 1.7998 5.84069 1.97939 5.84082 2.2002C5.84082 2.42111 5.66134 2.60059 5.44043 2.60059H2.56055C2.33963 2.60059 2.16016 2.42111 2.16016 2.2002C2.16029 1.97939 2.33971 1.7998 2.56055 1.7998H5.44043Z"/>',
    base: '<path d="M5.7105 2.61081C5.70202 2.5073 5.68807 2.4756 5.68277 2.46519C5.65026 2.40148 5.59854 2.34976 5.53483 2.31725C5.52442 2.31195 5.49272 2.29799 5.38921 2.28951C5.28021 2.28061 5.13562 2.28027 4.90727 2.28027H1.71167C1.48381 2.28027 1.33978 2.28065 1.23088 2.28951C1.12713 2.29799 1.09453 2.31194 1.08411 2.31725C1.02049 2.34979 0.968619 2.40151 0.936172 2.46519C0.930867 2.4756 0.916914 2.50727 0.908435 2.61081C0.899529 2.71981 0.899189 2.86439 0.899189 3.09275V6.28835C0.899189 6.51618 0.899572 6.66024 0.908435 6.76913C0.916912 6.87289 0.930862 6.90549 0.936172 6.91591C0.968655 6.9795 1.02052 7.03136 1.08411 7.06385C1.09453 7.06916 1.12713 7.08311 1.23088 7.09158C1.33978 7.10045 1.48384 7.10083 1.71167 7.10083H4.90727C5.13562 7.10083 5.28021 7.10049 5.38921 7.09158C5.49275 7.0831 5.52442 7.06915 5.53483 7.06385C5.59851 7.0314 5.65023 6.97953 5.68277 6.91591C5.68808 6.90549 5.70203 6.87289 5.7105 6.76913C5.71937 6.66023 5.71975 6.5162 5.71975 6.28835V3.09275C5.71975 2.86439 5.71941 2.71981 5.7105 2.61081ZM7.10085 5.7752V2.97486C7.10085 2.52557 7.10086 2.21457 7.0812 1.974C7.06197 1.739 7.02546 1.60991 6.97719 1.51517C6.86907 1.30316 6.69686 1.13095 6.48484 1.02283C6.3901 0.974559 6.26102 0.938051 6.02602 0.918816C5.78545 0.899161 5.47444 0.899168 5.02515 0.899168H2.22481C1.97644 0.899168 1.77523 0.697961 1.77523 0.449589C1.77523 0.201216 1.97644 8.66577e-06 2.22481 8.66577e-06H5.02515C5.4596 8.66577e-06 5.81314 -0.000218402 6.09883 0.0231233C6.38963 0.0468918 6.65018 0.0971686 6.89282 0.220754C7.27435 0.415154 7.58486 0.725668 7.77926 1.1072C7.90285 1.34984 7.95313 1.61039 7.97689 1.90119C8.00024 2.18688 8.00001 2.54041 8.00001 2.97486V5.7752C8.00001 6.02358 7.7988 6.22478 7.55043 6.22478C7.30206 6.22478 7.10085 6.02358 7.10085 5.7752ZM6.61891 6.28835C6.61891 6.50173 6.61994 6.68905 6.60735 6.8431C6.59432 7.00237 6.56545 7.16564 6.48484 7.32388C6.36608 7.55696 6.17588 7.74601 5.94281 7.86477C5.78448 7.94542 5.62137 7.97541 5.46202 7.98843C5.30793 8.00101 5.1207 7.99999 4.90727 7.99999H1.71167C1.49828 7.99999 1.31097 8.00102 1.15692 7.98843C0.997603 7.9754 0.834419 7.94542 0.676133 7.86477C0.443231 7.74604 0.253978 7.55679 0.13525 7.32388C0.0545985 7.1656 0.0246154 7.00241 0.0115863 6.8431C-0.00100011 6.68905 2.86819e-05 6.50173 2.90151e-05 6.28835V3.09275C2.90151e-05 2.87932 -0.000990295 2.69209 0.0115863 2.538C0.0246054 2.37865 0.0545994 2.21554 0.13525 2.05721C0.254008 1.82414 0.443056 1.63393 0.676133 1.51517C0.83438 1.43456 0.997644 1.40569 1.15692 1.39267C1.31097 1.38008 1.49828 1.38111 1.71167 1.38111H4.90727C5.12071 1.38111 5.30793 1.38009 5.46202 1.39267C5.62126 1.40568 5.78458 1.43464 5.94281 1.51517C6.17588 1.63393 6.36609 1.82414 6.48484 2.05721C6.56537 2.21544 6.59434 2.37876 6.60735 2.538C6.61993 2.69209 6.61891 2.87931 6.61891 3.09275V6.28835Z"/>',
    open: '<path d="M0.0888672 4.21338C0.0888672 2.16271 1.76586 0.506437 3.82715 0.506348C4.03702 0.506348 4.20703 0.676362 4.20703 0.88623C4.20696 1.09604 4.03697 1.26611 3.82715 1.26611C2.17882 1.2662 0.848633 2.58919 0.848633 4.21338C0.848755 5.83747 2.1789 7.16056 3.82715 7.16064C5.47547 7.16064 6.80554 5.83752 6.80566 4.21338C6.80566 4.00362 6.97583 3.83368 7.18555 3.8335C7.39542 3.8335 7.56543 4.00351 7.56543 4.21338C7.56531 6.264 5.88844 7.92041 3.82715 7.92041C1.76593 7.92032 0.0889887 6.26394 0.0888672 4.21338ZM1.76758 4.21338C1.76758 3.08146 2.6933 2.16952 3.82715 2.16943C4.03691 2.16943 4.20686 2.33959 4.20703 2.54932C4.20703 2.75918 4.03702 2.9292 3.82715 2.9292C3.10627 2.92929 2.52832 3.50793 2.52832 4.21338C2.52844 4.91873 3.10634 5.49649 3.82715 5.49658C4.54803 5.49658 5.12683 4.91878 5.12695 4.21338C5.12695 4.00351 5.29697 3.8335 5.50684 3.8335C5.7166 3.83362 5.88672 4.00359 5.88672 4.21338C5.8866 5.34525 4.961 6.25635 3.82715 6.25635C2.69337 6.25626 1.7677 5.3452 1.76758 4.21338ZM6.47168 0.109863C6.60762 0.155433 6.70692 0.273665 6.72754 0.415527L6.83496 1.1626L7.5918 1.27002C7.73468 1.29024 7.85398 1.38989 7.89941 1.52686C7.9448 1.66378 7.90902 1.81492 7.80664 1.9165L6.4707 3.23975C6.36923 3.34027 6.21963 3.37528 6.08398 3.33057L5.41309 3.10889L4.09473 4.4165C3.94566 4.56392 3.70525 4.56244 3.55762 4.41357C3.41003 4.26459 3.4108 4.02419 3.55957 3.87646L4.875 2.57178L4.65527 1.91455C4.60919 1.77728 4.64525 1.62588 4.74805 1.52393L6.08398 0.200684L6.16797 0.137207C6.25956 0.0867879 6.36959 0.0757621 6.47168 0.109863ZM5.45117 1.89697L5.61035 2.37354L6.10059 2.53564L6.72656 1.91455L6.44629 1.87549C6.27918 1.85173 6.14812 1.7203 6.12402 1.55322L6.08301 1.27002L5.45117 1.89697Z"/>',
  };
  const hTag = t => `<span class="htag ${HT[t][1]}"><svg width="8" height="8" viewBox="0 0 8 8" fill="currentColor" aria-hidden="true">${HI2[t]}</svg>${HT[t][0]}</span>`;
  const H_CHEV = '<svg width="10" height="10" viewBox="0 0 8 10" preserveAspectRatio="none" fill="none" aria-hidden="true"><path d="M7.55322 7.44171C7.74848 7.19763 7.74848 6.802 7.55322 6.55792L4.35303 2.55768C4.15775 2.31384 3.84119 2.31368 3.646 2.55768L0.445801 6.55792C0.250799 6.80194 0.250799 7.1977 0.445801 7.44171C0.640998 7.68571 0.957554 7.68554 1.15283 7.44171L3.99951 3.88336L6.84619 7.44171C7.04145 7.68579 7.35796 7.68579 7.55322 7.44171Z" style="fill:var(--neutral-600)"/></svg>', H_ARROW = '<svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true"><path d="M6.521 2.146C6.71626 1.95073 7.03374 1.95073 7.229 2.146L9.729 4.646C9.92427 4.84126 9.92427 5.15874 9.729 5.354L7.229 7.854C7.03374 8.04927 6.71626 8.04927 6.521 7.854C6.32573 7.65874 6.32573 7.34126 6.521 7.146L8.1665 5.50049L0.625 5.50049C0.348858 5.50049 0.124512 5.27614 0.124512 5C0.124512 4.72386 0.348858 4.49951 0.625 4.49951L8.1665 4.49951L6.521 2.854C6.32573 2.65874 6.32573 2.34126 6.521 2.146Z" style="fill:var(--neutral-500)"/></svg>';

  /* 변경 세트: {at, by, kind, reason, ch:[{t, l(변경 내용), b(이전 · null=신규), a(변경 · null=삭제)}]} — 최신순 */
  const hist = [
    {at:'2026.11.12 16:42', by:HIST_ME, kind:'change', reason:'PM Monthly 보고에서 Open 지연 감지. 고객 협의로 Open 2주 순연, 2026.11.10 합의(회의록 11/10).', ch:[
      {t:'period', l:'테스트 단계 종료일', b:'2025.01.14', a:'2025.01.28'},
      {t:'period', l:'안정화 단계 종료일', b:'2025.02.14', a:'2025.02.28'},
      {t:'open', l:'1차 Open 계획일', b:'2025.01.14', a:'2025.01.28'}]},
    {at:'2026.11.11 10:05', by:HIST_U2, kind:'monthly', reason:'분석 산출물 지연으로 분석 Baseline 합의 계획일 2주 순연 (고객 합의 진행 중).', ch:[
      {t:'base', l:'분석 Baseline 합의 계획일', b:'2024.08.12', a:'2024.08.26'}]},
    {at:'2026.11.07 14:18', by:HIST_U3, kind:'change', reason:'점검 기준 보완. 설계 단계 점검항목 2건 추가 (합의 불필요).', ch:[
      {t:'item', l:'설계 단계 점검항목 2건 추가', b:'17/19개', a:'19/19개'}]},
    {at:'2026.11.05 09:31', by:HIST_ME, kind:'change', reason:'고객 요청으로 6단계 명칭을 안정화로 변경하고, 안정화 단계는 공통 점검항목만 적용.', ch:[
      {t:'period', l:'6단계 단계명', b:'이행', a:'안정화'},
      {t:'item', l:'안정화 단계 점검항목 매핑', b:'테스트', a:'없음'}]},
    {at:'2026.11.03 11:12', by:HIST_ME, kind:'init', reason:'프로젝트 단계·기간·점검항목·Baseline/Open 초기 등록.', ch:[
      {t:'period', l:'단계/기간 6단계 등록', b:null},
      {t:'item', l:'단계별 점검항목 매핑 등록', b:null},
      {t:'base', l:'분석·설계 Baseline 등록', b:null},
      {t:'open', l:'1차 Open 등록', b:null}]},
  ];

  /* ---------- 저장본 스냅샷 · 비교 ---------- */
  const uids = new WeakMap(); let uidSeq = 0;
  const uidOf = o => { if (!uids.has(o)) uids.set(o, ++uidSeq); return uids.get(o); };
  const stName = r => r.name || `${r.no}단계`;
  const stLbl = c => c.name ? `${c.name} 단계` : `${c.no}단계`;   // 라벨용: '분석 단계' / 미입력 시 '1단계'
  function histSnap(){
    const stages = new Map();
    st.rows.forEach(r => { const n = countOf(r);
      stages.set(uidOf(r), {no:r.no, name:r.name, s:r.start?fmt(r.start):'미설정', e:r.end?fmt(r.end):'미설정', map:label(r.map), common:r.common, on:n.on, total:n.total}); });
    const msm = {};
    ['base','open'].forEach(k => { msm[k] = new Map(); ms.rows[k].forEach(r => msm[k].set(uidOf(r), {name:r.name.trim() || '(미입력)', date:r.date ? fmt(r.date) : '미설정'})); msm[k].na = !!ms.na[k]; });
    return {order:st.rows.map(uidOf).join(), orderTxt:st.rows.map(stName).join(' → '), stages, ms:msm};
  }
  let histBase = histSnap();   // 직전 저장본
  /* scope: {period, item, ms:'base'|'open'} — 저장 버튼이 담당하는 범위만 비교 */
  function histDiff(sc){
    const cur = histSnap(), base = histBase, ch = [];
    if (sc.period) {
      const same = [...cur.stages.keys()].filter(u => base.stages.has(u));
      const ord = o => o.split(',').filter(u => same.includes(+u)).join();
      if (ord(cur.order) !== ord(base.order)) ch.push({t:'period', l:'단계 순서', b:base.orderTxt, a:cur.orderTxt});
      cur.stages.forEach((c,u) => { const p = base.stages.get(u), nm = stLbl(c);
        if (!p) return ch.push({t:'period', l:`${nm} 추가`, b:null, a:`${c.s} ~ ${c.e}`});
        if (p.name !== c.name) ch.push({t:'period', l:`${c.no}단계 단계명`, b:p.name || '(미입력)', a:c.name || '(미입력)'});
        if (p.s !== c.s) ch.push({t:'period', l:`${nm} 시작일`, b:p.s, a:c.s});
        if (p.e !== c.e) ch.push({t:'period', l:`${nm} 종료일`, b:p.e, a:c.e});
      });
      base.stages.forEach((p,u) => { if (!cur.stages.has(u)) ch.push({t:'period', l:`${stLbl(p)} 삭제`, b:`${p.s} ~ ${p.e}`, a:null}); });
    }
    if (sc.item) cur.stages.forEach((c,u) => { const p = base.stages.get(u), nm = stLbl(c); if (!p) return;
      if (p.map !== c.map) ch.push({t:'item', l:`${nm} 점검항목 매핑`, b:p.map, a:c.map});
      if (p.common !== c.common) ch.push({t:'item', l:`${nm} 공통 점검항목`, b:p.common?'포함':'제외', a:c.common?'포함':'제외'});
      if (p.map === c.map && p.common === c.common && (p.on !== c.on || p.total !== c.total)) {
        const d = c.on - p.on;
        ch.push({t:'item', l: d > 0 ? `${nm} 점검항목 ${d}건 추가` : d < 0 ? `${nm} 점검항목 ${-d}건 제외` : `${nm} 점검항목 수`, b:`${p.on}/${p.total}개`, a:`${c.on}/${c.total}개`});
      }
    });
    [].concat(sc.ms || []).forEach(k => { const T = MS_TABS[k];
      if (!!base.ms[k].na !== !!cur.ms[k].na) ch.push({t:k, l:`${T.tab} 비대상`, b:base.ms[k].na ? '비대상' : '대상', a:cur.ms[k].na ? '비대상' : '대상'});
      cur.ms[k].forEach((c,u) => { const p = base.ms[k].get(u);
        if (!p) return ch.push({t:k, l:`${c.name} ${T.date}`, b:null, a:c.date});
        if (p.name !== c.name) ch.push({t:k, l:T.name, b:p.name, a:c.name});
        if (p.date !== c.date) ch.push({t:k, l:`${c.name} ${T.date}`, b:p.date, a:c.date});
      });
      base.ms[k].forEach((p,u) => { if (!cur.ms[k].has(u)) ch.push({t:k, l:`${p.name} 삭제`, b:p.date, a:null}); });
    });
    return {cur, ch};
  }
  function histCommit(sc, cur){
    if (sc.period) { histBase.order = cur.order; histBase.orderTxt = cur.orderTxt; }
    if (sc.period && sc.item) histBase.stages = cur.stages;
    else if (sc.item) histBase.stages.forEach((p,u) => { const c = cur.stages.get(u); if (c) Object.assign(p, {map:c.map, common:c.common, on:c.on, total:c.total}); });
    [].concat(sc.ms || []).forEach(k => { histBase.ms[k] = cur.ms[k]; });
  }

  /* ---------- 모달 관리: 한 화면에 1개만 ---------- */
  const MODALS = {hist:'#histModal', cf:'#cfModal', mail:'#mailModal'};
  let curModal = null, modalRet = null;
  function showModal(k){
    closeSB(); st.dp = null; st.asOpen = null; render();
    if (ms.dp) { ms.dp = null; msRender(); }
    if (!curModal) modalRet = document.activeElement;
    Object.entries(MODALS).forEach(([n, sel]) => $(sel).classList.toggle('show', n === k));
    curModal = k;
    ({hist:histRender, cf:cfRender, mail:mailRender})[k]();
    $(`${MODALS[k]} .hm-bd`).scrollTop = 0;
    (k === 'cf' ? $('#cfReason') : $(`${MODALS[k]} .hm-x`)).focus();
  }
  function hideModal(){
    if (!curModal) return;
    $(MODALS[curModal]).classList.remove('show'); curModal = null;
    if (modalRet && modalRet.isConnected) modalRet.focus({preventScroll:true});
  }

  /* ---------- Monthly 감지 변경: 설정 화면에서 반영 → [저장] → 설정 확정 모달 ----------
     모달 안에서는 편집하지 않음. 변경 이력(조회)은 '어디서 반영하는지' 안내 + 이동만 제공 */
  /* ===== Monthly 감지 (PM이 현장 수행 고객과 협의해 보고한 값) =====
     단계/기간: ① 단계명 변경 ② 단계 기준일 변경 · 주요 일정: ③ 합의/Open 계획일 변경 ④ 미입력 항목 신규 보고 */
  const PROJ_NM = '스마트팩토리 AI 통합 플랫폼';
  var monList = [];   // [{tab:'stage'|'base'|'open', kind:'name'|'period'|'date', row, next, applied, prev, bTxt, wasNew, mItem, mb, ma, why}]
  const monPend = null; function goToPend(){}   // (구버전 호환용 — 미사용)
  const MON_TAB = {stage:'단계/기간', base:'Baseline', open:'Open 일자'};
  const monLive = m => !(m.tab !== 'stage' && ms.na[m.tab]) && (m.tab === 'stage' ? st.rows.includes(m.row) : ms.rows[m.tab].includes(m.row)) && !(m.onlyChange && !m.applied && !m.row.date);   // onlyChange: 기존 값이 생긴 뒤(첫 저장 자동 입력 후)에만 변경 케이스로 노출   // 행이 삭제·유형 변경으로 사라지면 숨김
  const monLbl = m => m.kind === 'name' ? `${m.from} 단계명` : m.kind === 'period' ? `${m.row.name} 단계 기준일` : `${m.row.name} ${m.tab === 'open' ? '계획일' : MS_TABS[m.tab].date}`;
  const stRange = (r, e) => `${fmt(r.start)} ~ ${fmt(e || r.end)}`;
  function monB(m){   // 현재 값 (반영 후에는 반영 전 값)
    if (m.applied) return m.bTxt;
    return m.kind === 'name' ? m.row.name : m.kind === 'period' ? stRange(m.row) : (m.row.date ? fmt(m.row.date) : null);
  }
  const monA = m => m.kind === 'name' ? m.next : m.kind === 'period' ? stRange(m.row, m.applied ? null : m.next) : fmt(m.next);
  let monMail = null, monMailFocus = null;
  function monDetectStage(){   // 예시: 설계 종료일 +10일, '테스트' → '통합테스트'
    monList = monList.filter(m => m.tab !== 'stage');
    const d = st.rows.find(r => r.name === '설계'), t = st.rows.find(r => r.name === '테스트'), out = [];
    if (d) out.push({tab:'stage', kind:'period', row:d, next:addDays(d.end,10), applied:false, mItem:'설계 단계 기준일', mb:stRange(d), ma:stRange(d, addDays(d.end,10)), why:'고객 요청 화면 추가로 설계 기간 10일 연장'});
    if (t) out.push({tab:'stage', kind:'name', row:t, from:t.name, next:'통합테스트', applied:false, mItem:'테스트 단계명', mb:t.name, ma:'통합테스트', why:'고객 요청으로 단위·통합 테스트를 한 단계로 통합 수행'});
    monList = out.concat(monList);
    if (monMail) monMail.items = out.concat(monMail.items.filter(m => m.tab !== 'stage'));
  }
  function monDetectMs(){   // 예시: 설계 Baseline(미입력) 신규 보고 · 1차 Open 변경 · 2차 Open(미입력) 신규 보고
    const d = st.rows.find(r => r.name === '설계'), out = [];
    const mk = (tab, row, next, why) => ({tab, kind:'date', row, next, applied:false, mItem:`${row.name} ${tab === 'open' ? '계획일' : MS_TABS[tab].date}`, mb:row.date ? fmt(row.date) : '신규 보고', ma:fmt(next), why});
    const a0 = ms.rows.base[0], s0 = a0 && st.rows.find(r => r.name === a0.def);
    if (a0 && s0) { const it = mk('base', a0, addDays(s0.end, 21), '착수 보고 지연으로 분석 산출물 고객 합의 1주 순연'); it.onlyChange = true; it.mb = fmt(addDays(s0.end, 14)); out.push(it); }
    if (ms.rows.base[1] && d) out.push(mk('base', ms.rows.base[1], addDays(d.end, 21), '현업 요건 추가(보험금 청구 간소화)로 설계 리뷰 일정 확정'));
    if (ms.rows.open[0]) out.push(mk('open', ms.rows.open[0], new Date(2025,0,11), '설계 지연 및 통합테스트 범위 확대로 2주 순연'));
    if (ms.rows.open[1]) out.push(mk('open', ms.rows.open[1], new Date(2025,2,3), '2차 Open(모바일 채널) 일정 신규 협의'));
    monList = monList.concat(out);
  }
  /* Monthly 원본 메일 (서비스에 적재된 외부 메일 · 조회 전용). 클릭한 감지 건의 행을 강조 */
  function mailRender(){
    const M = monMail; if (!M) return;
    const rows = M.items.map(m => `<tr class="${m === monMailFocus ? 'hl' : ''}"><td>${esc(MON_TAB[m.tab])}</td><td>${esc(m.mItem)}</td><td class="d">${esc(m.mb)}</td><td class="d nx">${esc(m.ma)}</td><td>${esc(m.why)}</td></tr>`).join('');
    $('#mailBd').innerHTML = `
      <div class="ml-src"><b>${esc(M.src)}</b>${esc(M.loaded)} 서비스 적재 · 메일 원문은 수정할 수 없습니다.</div>
      <dl class="ml-meta">
        <dt>제목</dt><dd class="sj">${esc(M.subject)}</dd>
        <dt>보낸 사람</dt><dd>${esc(M.from)}</dd>
        <dt>받는 사람</dt><dd>${esc(M.to)}</dd>
        <dt>참조</dt><dd>${esc(M.cc)}</dd>
        <dt>보낸 날짜</dt><dd>${esc(M.sent)}</dd>
      </dl>
      <div class="ml-body">
        <p>안녕하세요, ${esc(M.proj)} PM 김도윤입니다.<br>11월 Monthly 보고 드립니다.</p>
        <h4>1. 진척 현황</h4>
        <p>· 계획 대비 실적: 계획 62.0% / 실적 58.4% (GAP -3.6%p)<br>· 설계 단계 산출물 고객 검토 진행 중 (화면설계서 2차 리뷰 11/14 완료)</p>
        <h4>2. 단계 및 주요 일정 변경</h4>
        <table class="ml-tbl"><thead><tr><th>구분</th><th>항목</th><th>기존</th><th>변경</th><th>사유</th></tr></thead><tbody>${rows}</tbody></table>
        <p>※ 상기 내용은 현업(수행 고객) 담당자와 협의 완료된 사항이며, 계약 담당자에게는 별도 공문으로 공유 예정입니다.</p>
        <h4>3. 이슈 및 리스크</h4>
        <p>· 대외계 인터페이스 사양 확정 지연 → 11월 말까지 확정 요청</p>
        <p>감사합니다.<br>김도윤 드림</p>
        <span class="ml-att"><svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M8.5 5.5 5.3 8.7a2 2 0 0 1-2.8-2.8L6 2.4a1.3 1.3 0 0 1 1.9 1.9L4.6 7.6"/></svg>11월_Monthly_보고서.pptx · 2.4MB</span>
      </div>`;
  }
  const pulseBtn = sel => { const b = $(sel); if (b) { b.classList.remove('pulse'); void b.offsetWidth; b.classList.add('pulse'); } };
  function monApply(i){
    const m = monList[i]; if (!m) return;
    if (m.tab === 'stage') { if (st.viewTab === 'fixed') enterEdit(); } else enterEditMs();   // View 상태 → 해당 영역 편집 모드로 전환 후 반영
    m.bTxt = monB(m); m.wasNew = m.bTxt == null;
    if (m.kind === 'name') { m.prev = m.row.name; m.row.name = m.next; }
    else if (m.kind === 'period') {
      m.prev = st.rows.map(r => [r, r.start, r.end]);
      const k = st.rows.indexOf(m.row); m.row.end = m.next;
      for (let j = k+1; j < st.rows.length; j++){ const p = st.rows[j-1], n = st.rows[j], len = dayDiff(n.start, n.end); n.start = addDays(p.end, 1); n.end = addDays(n.start, Math.max(0, len)); }
    } else { m.prev = m.row.date; m.row.date = m.next; ms.open = true; ms.tab = m.tab; ms.dp = null; }
    m.applied = true; st.saved = false;
    render(); msRender();
    pulseBtn(m.tab === 'stage' ? '#saveBtn' : '#ms [data-mact="save"]');
  }
  function monUndo(i){
    const m = monList[i]; if (!m) return;
    if (m.kind === 'name') m.row.name = m.prev;
    else if (m.kind === 'period') m.prev.forEach(([r,s,e]) => { r.start = s; r.end = e; });
    else m.row.date = m.prev;
    m.applied = false; render(); msRender();
  }
  function monKeep(i){
    const m = monList[i]; if (!m) return; const b = monB(m), l = monLbl(m);
    monList.splice(i,1); render(); msRender();
    toast('ok', b == null ? `${l}은 입력하지 않고 미입력으로 유지합니다.` : `${l}을 현재 값(${b})으로 유지합니다.`);
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('.mnoti [data-pact]'); if (!a) return;
    e.stopPropagation(); const i = +a.dataset.mi;
    if (a.dataset.pact === 'apply') monApply(i);
    else if (a.dataset.pact === 'undo') monUndo(i);
    else if (a.dataset.pact === 'keep') monKeep(i);
    else if (a.dataset.pact === 'mail') { monMailFocus = monList[i]; showModal('mail'); }
  }, true);
  /* 단계/기간 Notification + 상태 탭(설정중) 미확인 점 — applyView 에서 호출 */
  function monPaint(){
    if (!monList) return;
    const n = $('#stNoti'); if (n) n.innerHTML = monNotiHTML('stage');
    const t = $('#tabEditing'), dot = st.viewTab === 'fixed' && monList.some(m => m.tab === 'stage' && !m.applied && monLive(m));
    t.innerHTML = '설정중' + (dot ? '<i class="mdot" title="Monthly 변경 감지 — 확인 필요"></i>' : '');
  }

  /* ===== 편집(설정중) ↔ 확정 =====
     · 그룹 ①: 단계/기간 설정 + 단계별 점검항목 설정 — View/Edit 연동 (설정중/확정 탭, 어느 쪽 [저장]이든 둘 다 View, [편집]이면 둘 다 Edit)
     · 그룹 ②: 주요 일정 관리 — 분리 (자체 [저장] → 해당 영역만 View, 자체 [편집] → 해당 영역만 Edit, 설정중/확정 탭 영향 없음) */
  let editSnap = null;
  function takeSnap(){
    editSnap = {type: $('#ptypeTx').textContent.trim(), histBase, rows: st.rows.slice(),
      f: new Map(st.rows.map(r => [r, {name:r.name, start:r.start, end:r.end, map:[...r.map], common:r.common, off:new Set(r.off), blxIn:new Set(r.blxIn || [])}])),
      added: added.map(a => ({...a})),
      ms: {base: ms.rows.base.map(r => [r, {...r}]), open: ms.rows.open.map(r => [r, {...r}])}, na: {...ms.na}};
  }
  function enterEdit(){   // 단계/기간 + 단계별 점검항목 (연동)
    if (st.viewTab === 'edit') return;
    takeSnap(); st.locked = false; setViewTab('edit');
  }
  function enterEditMs(){   // 주요 일정 관리 (분리)
    if (!ms.locked) return;
    ms.locked = false; msRender();
  }
  function setPtypeUI(t){
    $('#ptypeTx').textContent = $('#ptypeHeadTx').textContent = t;
    document.querySelectorAll('#ptypeList .mi').forEach(x => x.setAttribute('aria-selected', x.dataset.pt === t));
  }
  const GRP_TAB = {stage:'period', base:'ms', open:'ms'};
  const scTabs = sc => [...(sc.period ? ['stage'] : []), ...[].concat(sc.ms || [])];
  const scGroup = sc => sc.ms ? 'ms' : sc.period ? 'period' : 'item';
  function otherDirty(sc){   // 이번 저장으로 취소될 다른 영역의 저장 안 한 변경
    const g = scGroup(sc), out = [];
    if (g === 'item' && (histDiff({period:true}).ch.length || (editSnap && $('#ptypeTx').textContent.trim() !== editSnap.type))) out.push("'단계/기간 설정(프로젝트 유형 포함)'");
    /* 주요 일정 관리는 단계 영역과 분리 → 서로의 저장 안 한 변경을 취소하지 않음 */
    return out;
  }
  function revertGroup(g){
    const S = editSnap; if (!S) return;
    if (g === 'period') {
      const tyBack = $('#ptypeTx').textContent.trim() !== S.type;
      if (tyBack) {   // 프로젝트 유형도 마지막 저장 상태로
        curType = st.ptype = S.type; setPtypeUI(S.type); setMaster(S.type);
        S.histBase.ms = histBase.ms; histBase = S.histBase;   // 주요 일정 저장분은 유지
        Object.keys(typeStash).forEach(k => delete typeStash[k]);
      }
      st.rows = S.rows.slice();
      S.rows.forEach(r => { const f = S.f.get(r); r.name = f.name; r.start = f.start; r.end = f.end; });
      if (tyBack) {
        const src = BL_SRC[S.type];
        if (!msAutoDone && src) { ms.rows.base.slice(0,2).forEach((r,k) => { r.name = `${src[k]} Baseline`; r.def = src[k]; }); { const nb = histSnap().ms.base; nb.na = !!histBase.ms.base.na; histBase.ms.base = nb; } }
        monDetectStage();
      }
    }
    if (g === 'item') {
      st.rows.forEach(r => { const f = S.f.get(r); if (f) { r.map = [...f.map]; r.common = f.common; r.off = new Set(f.off); r.blxIn = new Set(f.blxIn); } });
      added.splice(0, added.length, ...S.added.map(a => ({...a})));
    }
    if (g === 'ms') ms.na = {...S.na};
    if (g === 'ms') ['base','open'].forEach(k => { ms.rows[k] = S.ms[k].map(([r,f]) => Object.assign(r, f)); ms.checked[k].clear(); });
    monList.forEach(m => { if (m.applied && GRP_TAB[m.tab] === g) m.applied = false; });
  }
  /* 처음 진입 후 첫 단계/기간 [저장] 1회: Baseline 합의 계획일(미입력)을 해당 단계 종료일 +2주로 자동 입력 (이력 미기록 · 초기 세팅) */
  let msAutoDone = false;
  function msAutoFill(){
    if (msAutoDone) return 0; msAutoDone = true; let n = 0;
    ms.rows.base.forEach(r => { const s = r.def && st.rows.find(x => x.name === r.def); if (s && s.end && !r.date) { r.date = addDays(s.end, 14); n++; } });
    { const nb = histSnap().ms.base; nb.na = !!histBase.ms.base.na; histBase.ms.base = nb; }
    return n;
  }
  function saveDone(g){
    if (g === 'ms') { ms.locked = true; ms.dp = null; Object.values(ms.checked).forEach(c => c.clear()); msRender(); return 0; }   // 주요 일정 관리: 해당 영역만 View
    if (g === 'item') revertGroup('period');   // 단계별 점검항목 저장 → 단계/기간의 저장 안 한 변경 취소 (두 영역 연동)
    const n = g === 'period' ? msAutoFill() : 0;
    editSnap = null; st.saved = true; st.locked = false;
    setViewTab('fixed');
    return n;
  }
  /* 처음 진입 시(첫 저장 전) 프로젝트 유형 변경 → Baseline 명도 유형에 맞춰 변경 · 단계/기간 Monthly 감지 대상 갱신 */
  const BL_SRC = {'AD 사업':['분석','설계'], 'HW/SW사업':['착수/분석','설계']};
  document.addEventListener('ptypechange', e => {
    const src = BL_SRC[e.detail.type];
    if (!msAutoDone && src) { ms.rows.base.slice(0,2).forEach((r,k) => { r.name = `${src[k]} Baseline`; r.def = src[k]; }); { const nb = histSnap().ms.base; nb.na = !!histBase.ms.base.na; histBase.ms.base = nb; } }
    monDetectStage(); render(); msRender();
  });
  function histPendRender(){
    $('#histPend').innerHTML = '';   /* Figma 1053:631223: 변경 이력 팝업 상단 안내 제거 → 주요 일정 관리 안 Notification(1308:131596)으로 이동 */
    return;
    $('#histPend').innerHTML = monPend && !monPend.applied
      ? `<div class="hpend" role="status"><span class="pk">확정 대기</span>
          <p class="pt">${esc(monPend.src)}에서 감지된 변경 1건이 있어요. <span>반영하면 주요 일정 관리에 값이 채워지고, 저장하면 이력에 기록됩니다.</span></p>
          <button type="button" class="lk" data-pendgo>반영하기 ›</button></div>`
      : '';
  }

  /* ---------- 변경 이력 팝업 ---------- */
  const hs = {tab:'all', sel:null, edit:null, saved:null};   // edit = 사유 수정 중인 세트 · saved = 방금 수정한 세트(강조)
  const canEdit = h => h.by === HIST_ME;   // 본인이 기록한 세트만 사유 수정 가능   // sel = 펼쳐진 세트 (hist 항목 객체)
  const valHTML = c => c.b == null
    ? `<span class="vl"><b class="nw">신규</b>${c.a ? `<b class="af">${esc(c.a)}</b>` : ''}</span>`
    : `<span class="vl"><span class="bf">${esc(c.b)}</span>${H_ARROW}${c.a == null ? '<b class="del">삭제</b>' : `<b class="af">${esc(c.a)}</b>`}</span>`;
  function rsnHTML(h, i){
    const meta = h.edited ? `<span class="meta">${h.edited} 사유 수정</span>` : '';
    if (hs.edit !== h) return `<div class="hrsn"><div class="th"><p class="t">변경 사유</p>${meta}
        </div><!-- 변경 이력은 조회 전용: 사유 [수정] 버튼 미노출 -->
        <p class="v ${hs.saved===h?'saved':''}" title="${esc(h.reason)}">${esc(h.reason)}</p></div>`;
    return `<div class="hrsn editing"><div class="th"><label class="t" for="rsnTa">변경 사유<em aria-hidden="true">*</em></label>${meta}</div>
        <ul class="cf-guide">
          <li><em>고객 합의일·근거(공문·메일·회의록)</em>도 함께 적어 주세요.</li>
          <li>예시) 고객 요청으로 설계·개발 일정 2주 순연. 2026.03.20 고객 합의(공문 #2026-123)</li>
        </ul>
        <textarea id="rsnTa" placeholder="변경 사유를 입력해주세요." maxlength="500" aria-required="true" aria-describedby="rsnErr">${esc(hs.draft)}</textarea>
        <p class="cf-err" id="rsnErr" hidden>변경 사유를 입력해주세요.</p>
        <div class="foot"><span class="cnt" id="rsnCnt">${hs.draft.length}/500</span>
          <div class="acts"><button type="button" class="c" data-rsncancel>취소</button><button type="button" class="s" data-rsnsave="${i}">저장</button></div></div></div>`;
  }
  function rsnSave(){
    const ta = $('#rsnTa'), v = ta.value.trim(), h = hs.edit;
    if (!v) { ta.classList.add('err'); $('#rsnErr').hidden = false; ta.focus(); return; }
    if (v !== h.reason) { const d = new Date(); h.reason = v; h.edited = `${fmt(d).slice(5)} ${pad(d.getHours())}:${pad(d.getMinutes())}`; hs.saved = h; }
    hs.edit = null; histRender(); hs.saved = null;
    const b = $(`#histList [data-hist="${hist.indexOf(h)}"]`); if (b) b.focus({preventScroll:true});
  }
  function rsnCancel(){ const h = hs.edit; hs.edit = null; histRender(); const e = $(`#histList [data-rsnedit="${hist.indexOf(h)}"]`); if (e) e.focus(); }
  /* EmptyState (Figma 1326:153131) — 변경 이력 · 설정 확정 공통 */
  // [가이드 · 절대 규칙] 정보 자체가 없음 → EmptyState common 아이콘 원본 (Figma 6721:93646)
  const noDataHTML = t => `<div class="hnodata" role="status"><span class="ic"><svg class="es-common" width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 20C6 12.268 12.268 6 20 6C27.732 6 34 12.268 34 20C34 27.732 27.732 34 20 34C12.268 34 6 27.732 6 20Z" fill="#E0E7FF"/><path d="M6 20C6 12.268 12.268 6 20 6C27.732 6 34 12.268 34 20C34 27.732 27.732 34 20 34C12.268 34 6 27.732 6 20Z" fill="#6684FF" fill-opacity="0.02"/><circle cx="14.8" cy="19.9999" r="1.1" fill="#ABB1BB"/><circle cx="14.8" cy="19.9999" r="1.1" fill="#6684FF" fill-opacity="0.08"/><circle cx="19.9999" cy="19.9999" r="1.1" fill="#ABB1BB"/><circle cx="19.9999" cy="19.9999" r="1.1" fill="#6684FF" fill-opacity="0.08"/><circle cx="25.2" cy="19.9999" r="1.1" fill="#ABB1BB"/><circle cx="25.2" cy="19.9999" r="1.1" fill="#6684FF" fill-opacity="0.08"/></svg></span><p>${t}</p></div>`;
  function histRender(){
    histPendRender();
    $('#histTabs').innerHTML = HT_TABS.map(([k,l]) => `<button type="button" class="htab ${hs.tab===k?'on':''}" role="tab" aria-selected="${hs.tab===k}" data-htab="${k}">${l}</button>`).join('');
    const list = hist.map((h,i) => [h, i]).filter(([h]) => hs.tab === 'all' || h.ch.some(c => c.t === hs.tab));
    $('#histCnt').textContent = list.length;
    $('#histList').innerHTML = list.length ? list.map(([h,i], k) => {
      const open = hs.sel === h;
      const det = !open ? '' : `<div class="hdet" id="histDet${i}"><div class="hdbox">
          <div class="hchl">${h.ch.map(c => `<div class="hch">${hTag(c.t)}<span class="lb">${esc(c.l)}</span>${valHTML(c)}</div>`).join('')}</div>
          ${rsnHTML(h, i)}</div></div>`;
      return `<div class="hrow ${open?'open':''}">
        <button type="button" class="hr hgrid" data-hist="${i}" aria-expanded="${open}" ${open?`aria-controls="histDet${i}"`:''}>
          <span class="hc no">${list.length - k}</span>
          <span class="hc at">${h.at}</span>
          <span class="hc sum" title="${esc(h.reason)}"><span class="tx">${esc(h.reason)}</span></span>
          <span class="hc kd"><span class="hk ${HK[h.kind][1]}">${HK[h.kind][0]}</span></span>
          <span class="hc by" title="${esc(byTxt(h.by))}"><span class="tx">${esc(byTxt(h.by))}</span></span>
          <span class="hc chev">${H_CHEV}</span>
        </button>${det}</div>`;
    }).join('') : noDataHTML('변경이력이 없습니다.');
    $('#histModal').classList.toggle('nodata', !list.length);   // 현재 탭 결과 0건: 표 헤더 숨기고 EmptyState
    $('#histModal').classList.toggle('none', !hist.length);     // 전체 이력 0건: Figma 1326:152202 (높이 자동 · 하단 버튼 없음)
  }
  $('#histBtn').addEventListener('click', e => { e.stopPropagation(); hs.tab = 'all'; hs.sel = null; hs.edit = null; showModal('hist'); });
  $('#histModal').addEventListener('input', e => { if (e.target.id !== 'rsnTa') return; hs.draft = e.target.value; $('#rsnCnt').textContent = `${e.target.value.length}/500`;
    if (e.target.value.trim()) { e.target.classList.remove('err'); $('#rsnErr').hidden = true; } });
  $('#toastMore').addEventListener('click', e => { e.stopPropagation(); $('#toast').classList.remove('show'); const a = toastAct; toastAct = null; if (a) a.fn(); });
  $('#mailModal').addEventListener('click', e => { e.stopPropagation(); if (e.target === e.currentTarget || e.target.closest('[data-mclose]')) hideModal(); });
  $('#histModal').addEventListener('click', e => {
    e.stopPropagation();
    if (e.target === e.currentTarget && hs.edit) return;   // 사유 수정 중에는 딤 클릭으로 닫지 않음 (입력 보호)
    if (e.target === e.currentTarget || e.target.closest('[data-mclose]')) { hs.edit = null; return hideModal(); }   // 딤 영역 · X
    if (e.target.closest('[data-pendgo]')) return goToPend();
    if (e.target.closest('[data-histok]')) {   // 하단 [변경 확정]: 수정 중인 사유가 있으면 저장 후 닫기 (빈 사유면 닫지 않음)
      if (hs.edit) { rsnSave(); if (hs.edit) return; }
      return hideModal();
    }
    const ed = e.target.closest('[data-rsnedit]');
    if (ed) { const h = hist[+ed.dataset.rsnedit]; hs.edit = h; hs.draft = h.reason; histRender();
      const ta = $('#rsnTa'); ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); return; }
    if (e.target.closest('[data-rsnsave]')) return rsnSave();
    if (e.target.closest('[data-rsncancel]')) return rsnCancel();
    if (e.target.closest('.hrsn.editing')) return;   // 입력 영역 안 클릭은 무시
    const tb = e.target.closest('[data-htab]');
    if (tb) { hs.tab = tb.dataset.htab; hs.sel = null; hs.edit = null; histRender(); $(`#histTabs [data-htab="${hs.tab}"]`).focus(); return; }
    const b = e.target.closest('[data-hist]'); if (!b) return;
    const i = +b.dataset.hist, h = hist[i];
    hs.sel = hs.sel === h ? null : h; hs.edit = null; histRender();   // 한 번에 1개 세트만 펼침 (편집 중이던 사유는 취소)
    const n = $(`#histList [data-hist="${i}"]`); n.focus({preventScroll:true});
    const L = $('#histList'), row = n.parentElement;   // 목록 안에서 스크롤: 펼친 세트를 목록 상단으로
    const y = row.getBoundingClientRect().top - L.getBoundingClientRect().top + L.scrollTop;
    L.scrollTop = hs.sel ? y : Math.min(L.scrollTop, y);
  });

  /* ---------- 설정 확정・변경 내용 확인 팝업 ---------- */
  let pend = null;   // {sc, cur, ch, done}
  function cfOpen(sc, done){
    const {cur, ch} = histDiff(sc);
    const tabs = scTabs(sc), ap = monList.filter(m => m.applied && tabs.includes(m.tab));
    const mon = ap.length > 0 && ch.length > 0;
    const pre = mon ? `PM Monthly(11월) 보고 반영: ${ap.map(m => `${monLbl(m)} ${monA(m)}`).join(', ')}. 현장 고객 협의 완료, ` : '';
    pend = {sc, cur, ch, done, mon, pre, disc: otherDirty(sc)};   // 저장 클릭 시 변경 유무와 관계없이 항상 팝업 노출 (변경 0건이면 빈 목록 안내)
    showModal('cf');
  }
  function cfRender(){
    if (!pend) return;
    const ch = pend.ch, n = ch.length;
    $('#cfInfo').innerHTML = n
      ? `이번 저장으로 아래 <b>${n}건</b>이 변경됩니다. 사유를 입력하면 <b>하나의 변경 세트</b>로 기록됩니다.`
      : `이번 저장으로 변경되는 내용이 없습니다. 변경 사유를 입력하고 <b>변경 확정</b>을 누르면 현재 설정 그대로 저장됩니다.`;
    if (pend.disc && pend.disc.length) $('#cfInfo').innerHTML += `<br><span style="color:#e05a00">※ 저장하지 않은 ${pend.disc.join(', ')} 변경은 취소되고 마지막 저장 상태로 돌아갑니다.</span>`;
    $('#cfCnt').textContent = n;
    $('#cfList').innerHTML = ch.map((c,i) => `<div class="cfr cgrid">
        <span class="no">${n - i}</span><span class="kd">${hTag(c.t)}</span><span class="tx">${esc(c.l)}</span>
        ${c.b == null
          ? `<span class="nw">신규</span><span class="ar"></span><span class="af">${c.a ? esc(c.a) : ''}</span>`
          : `<span class="bf">${esc(c.b)}</span><span class="ar">${H_ARROW}</span>${c.a == null ? '<span class="del" style="justify-content:center">삭제</span>' : `<span class="af">${esc(c.a)}</span>`}`}
      </div>`).join('') || noDataHTML('변경된 내용이 없습니다.');
    $('#cfModal').classList.toggle('nodata', !n);   // 변경 0건: 표 헤더 숨기고 EmptyState
    const ta = $('#cfReason'); ta.value = pend.pre || ''; ta.classList.remove('err'); $('#cfErr').hidden = true;
    if (pend.pre) setTimeout(() => ta.setSelectionRange(ta.value.length, ta.value.length), 0);
    cfOkSync();
  }
  /* Figma 1308:134312 Case3: 변경이 있고 사유 미입력이면 [변경 확정] 비활성 */
  function cfOkSync(){ $('#cfModal [data-cfok]').disabled = !$('#cfReason').value.trim(); }   // 변경 사유 필수 (변경 0건 포함) — 미입력 시 [변경 확정] 비활성
  function cfConfirm(){
    const ta = $('#cfReason'), v = ta.value.trim();
    if (!v) { ta.classList.add('err'); $('#cfErr').hidden = false; ta.focus(); cfOkSync(); return; }   // 변경 사유 필수
    if (!pend.ch.length) { const p = pend; pend = null; hideModal(); return p.done(0); }   // 변경 0건: 사유 입력 후 저장 (이력 미기록)
    const d = new Date(), p = pend; pend = null;
    hist.unshift({at:`${fmt(d)} ${pad(d.getHours())}:${pad(d.getMinutes())}`, by:HIST_ME, kind:p.mon ? 'monthly' : 'change', reason:v, ch:p.ch});
    histCommit(p.sc, p.cur);
    { const tb = scTabs(p.sc); monList = monList.filter(m => !(m.applied && tb.includes(m.tab))); }   // 저장 확정된 Monthly 반영 건은 목록에서 제거
    hideModal();
    p.done(p.ch.length);
  }
  $('#cfModal').addEventListener('click', e => {
    e.stopPropagation();
    if (e.target.closest('[data-mclose]')) { pend = null; return hideModal(); }   // X · 취소 (딤 클릭으로는 닫지 않음: 입력 보호)
    if (e.target.closest('[data-cfok]')) cfConfirm();
  });
  $('#cfReason').addEventListener('input', e => { if (e.target.value.trim()) { e.target.classList.remove('err'); $('#cfErr').hidden = true; } cfOkSync(); });

  document.addEventListener('keydown', e => {
    if (!curModal) return;
    if (curModal === 'hist' && hs.edit) {
      if (e.key === 'Escape') { e.stopPropagation(); return rsnCancel(); }
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); return rsnSave(); }
    }
    if (e.key === 'Escape') { e.stopPropagation(); if (curModal === 'cf') pend = null; hideModal(); return; }
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && curModal === 'cf') { e.preventDefault(); cfConfirm(); return; }
    if (e.key === 'Tab') {   // 포커스가 팝업 밖으로 나가지 않도록
      const f = [...document.querySelectorAll(`${MODALS[curModal]} button:not(:disabled), ${MODALS[curModal]} textarea`)], a = document.activeElement;
      if (e.shiftKey && a === f[0]) { e.preventDefault(); f[f.length-1].focus(); }
      else if (!e.shiftKey && a === f[f.length-1]) { e.preventDefault(); f[0].focus(); }
    }
  }, true);

  msReady = true;
  msRender();

  render();
  /* Monthly 감지 (Figma 841:500711): 토스트 미노출 — 감지값을 주요 일정 관리에 바로 반영하고 Notification으로 안내.
     [저장] → 설정 확정에서 사유 입력 후 확정하면 Notification 사라짐 */
  /* Monthly 감지: 자동 반영하지 않음 — 전→후 날짜를 보여주고 사용자가 [반영]/[현재 일정 유지] 선택 (Baseline·Open 모두) */
  monList = []; monDetectStage(); monDetectMs();
  monMail = {items:monList.slice(), src:'PM Monthly (11월)', loaded:'2026.11.18 09:12', proj:PROJ_NM,
    subject:`[${PROJ_NM}] 11월 Monthly 보고`, from:'김도윤 PM <pm.kim@example.com>',
    to:'PMO <pmo@example.com>', cc:'사업관리팀 <biz@example.com>', sent:'2026.11.18 (수) 08:47'};
  takeSnap();   // 처음 진입: 설정중(편집 모드)
  const fm = monList.find(m => m.tab !== 'stage'); if (fm) { ms.open = true; ms.tab = fm.tab; }
  msRender(); render();
})();

/* 프로젝트 유형 SelectBox (Figma 1335:535035, 단일 선택) */
(function(){
  const box=document.getElementById('ptype'), btn=document.getElementById('ptypeBtn'), pop=document.getElementById('ptypePop'), head=document.getElementById('ptypeHead');
  const items=[...pop.querySelectorAll('.mi')]; let kb=-1;
  const setKb=i=>{ kb=i; items.forEach((m,j)=>m.classList.toggle('kb',j===i)); if(i>=0) btn.setAttribute('aria-activedescendant',items[i].id); };
  const open=v=>{ if(v&&btn.disabled) return; pop.hidden=!v; box.classList.toggle('open',v); btn.setAttribute('aria-expanded',v); setKb(v?items.findIndex(m=>m.getAttribute('aria-selected')==='true'):-1); };
  const pick=m=>{ items.forEach(x=>x.setAttribute('aria-selected',x===m)); document.getElementById('ptypeTx').textContent=document.getElementById('ptypeHeadTx').textContent=m.dataset.pt; open(false); btn.focus();
    box.dispatchEvent(new CustomEvent('ptypechange',{bubbles:true,detail:{type:m.dataset.pt}})); };
  box.ptypeClose=()=>open(false);
  btn.addEventListener('click',e=>{ e.stopPropagation(); open(pop.hidden); });
  head.addEventListener('click',e=>{ e.stopPropagation(); open(false); btn.focus(); });
  pop.addEventListener('click',e=>{ e.stopPropagation(); const m=e.target.closest('.mi'); if(m) pick(m); });
  pop.addEventListener('mousemove',e=>{ const m=e.target.closest('.mi'); if(m) setKb(items.indexOf(m)); });
  document.addEventListener('click',()=>{ if(!pop.hidden) open(false); });
  box.addEventListener('keydown',e=>{
    if(pop.hidden){ if(e.key==='ArrowDown'||e.key==='ArrowUp'){ e.preventDefault(); open(true); } return; }
    if(e.key==='Escape'){ e.preventDefault(); e.stopPropagation(); open(false); btn.focus(); }
    else if(e.key==='ArrowDown'){ e.preventDefault(); setKb((kb+1)%items.length); }
    else if(e.key==='ArrowUp'){ e.preventDefault(); setKb((kb-1+items.length)%items.length); }
    else if(e.key==='Enter'||e.key===' '){ e.preventDefault(); if(kb>=0) pick(items[kb]); }
    else if(e.key==='Tab') open(false);
  });
})();
