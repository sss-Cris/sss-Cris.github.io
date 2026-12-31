// Public profile. Text pairs are [Chinese, English].
const person = {
 name:'Yifan Guan',cn:'关燚凡',handle:'sss-Cris',number:22,
 currentSchool:['电子科技大学','University of Electronic Science and Technology of China'],
 currentProgram:['计算机科学与技术 · 博士在读','Computer Science and Technology · PhD student'],
 photo:'images/guan.jpg',
 tagline:['图表示学习 · 多粒度计算 · 文本分类','Graph learning · Granular computing · NLP'],
 school:['重庆邮电大学','Chongqing University of Posts and Telecommunications'],
 faculty:['计算机科学与技术学院','School of Computer Science and Technology'],
 education:[
 {dates:'2023.09 – 2026.06',title:['计算机技术 · 硕士研究生','Computer Technology · Master’s studies']},
 {dates:'2019.09 – 2023.06',title:['计算机科学与技术 · 本科','Computer Science and Technology · Undergraduate']}
 ],
 experience:[
 {dates:'2025.10 – 2026.02',proof:'proofs/internship.png',title:['重庆蚂蚁消费金融 · 数据分析实习生','Chongqing Ant Consumer Finance · Data Analysis Intern'],
 text:['清洗并整合多源数据，构建模型特征。复现子图采样算法，用稀疏子图减少图模型的计算量。','Cleaned and combined data from multiple sources, engineered features and reproduced subgraph sampling methods to reduce graph computation.']},
 {dates:'2022.09 – 2023.07',title:['学业互助中心 · 综合部主任','Academic Support Center · General Affairs Lead'],
 text:['统筹校级活动和校长座谈会，参与组织 PASS 朋辈辅导，覆盖 3,000 余人次。','Coordinated campus events and meetings with the university president. Helped run PASS peer tutoring sessions with over 3,000 attendances.']},
 {dates:'2020.09 – 2021.07',title:['重邮云互助朋辈辅导工作室 · 负责人','CQUPT Online Peer Tutoring Studio · Team Lead'],
 text:['招募 37 名学生导师，组织 8 门课程，累计服务 1,160 人次。','Recruited 37 peer tutors and organized eight courses with 1,160 attendances.']}
 ],
 skills:['Python','PyTorch','PyG','GCN','GAT','GraphSAGE'],
 focus:['图表示学习、多粒度计算与文本分类','Graph representation learning, granular computing and text classification'],
 applied:[
 {title:['金融场景下的图学习','Graph learning for finance'],text:['负责技术方案，设计子图采样和对比学习方法，结合图结构与其他属性建模。','Led technical design, combining subgraph sampling and contrastive learning with structural and non-graph features.']},
 {title:['多维风险预警系统','Multidimensional risk assessment'],text:['主导需求调研与模型设计，用粗糙集筛选特征，再用 Transformer 建模。','Led requirements analysis and model design, using rough sets for feature selection and a Transformer for modeling.']}
 ]
}
const paper={
 title:'GFork: A gated fusion network on multi-granularity heterogeneous pruning graphs for effective text classification',
 authors:'Zeli Wang, Yifan Guan, Longlong Lin, Guoyin Wang',
 venue:'Expert Systems with Applications',year:2026,
 doi:'10.1016/j.eswa.2026.131587',project:'GFork',key:'wang2026gfork',volume:313,article:131587,
 area:['图学习与文本分类','Graph learning for text classification'],
 finding:['GFork 将短语作为图节点，连接跨句指代同一对象的表达，再用门控机制融合上下文和图结构信息。在 5 个文本分类数据集上与 13 种方法比较，GFork 在其中 4 个数据集上取得最高准确率。','GFork connects phrases that refer to the same entity across sentences. A gate combines contextual and graph representations. In a comparison with 13 baselines, GFork achieved the highest accuracy on four of five text classification datasets.']
}
const mghrlPaper={
 title:'Multi-granularity Adaptive Hypergraph Representation Learning via Granular-ball',
 authors:'Sen Zhao, Yifan Guan, Jinyuan Ni, Gaojie Xu, Zhang Xu, Xiaoyu Lian, Yi Liu, Yi Wang, Wei Wang',
 venue:'arXiv:2609.05574',year:2026,project:'MGHRL',
 url:'https://arxiv.org/abs/2609.05574',preprint:true,key:'zhao2026mghrl',primaryClass:'cs.LG',
 area:['多粒度超图表示学习','Multi-granularity hypergraph learning'],
 finding:['MGHRL 根据图的连接结构自适应地划分粒球，在不同尺度上生成超边，再融合各个尺度的节点特征。在 7 个引文和社交网络数据集上，节点分类的平均测试准确率为 86.84%。','MGHRL splits granular balls based on graph topology to form hyperedges at multiple scales. It combines node features across these scales and achieves 86.84% mean test accuracy on seven citation and social network datasets.']
}
const publications=[paper,mghrlPaper]
const distinctions=[
 {year:2021,proof:'proofs/2021-lead.jpg',title:['重庆市普通高校优秀学生干部','Outstanding Student Leader, Chongqing'],short:['市级优秀学生干部','Student leadership'],detail:['重庆市教育委员会 · 2021 年 6 月','Chongqing Municipal Education Commission · June 2021']},
 {year:2020,proof:'proofs/2020-lead.jpg',title:['重庆邮电大学优秀学生干部','Outstanding Student Leader, CQUPT'],detail:['2019—2020 学年 · 校级表彰','University distinction · 2019–2020']},
 // 本科四次获奖中的一次。保留在年度卡，列表只计汇总项。
 {year:2020,annualOnly:true,title:['重庆邮电大学学业奖学金二等奖','Academic Scholarship, Second Class, CQUPT'],detail:['本科期间共获 4 次，含本次（2020 年 11 月）。','November 2020 · One of four undergraduate awards.']}
]
const contests=[
 {year:2025,proof:'proofs/innovation.jpg',title:['中国国际大学生创新大赛','China International College Students’ Innovation Competition'],short:['创新大赛 · 银奖','Innovation · Silver'],detail:['重庆赛区选拔赛银奖','Silver Award, Chongqing regional selection']},
 {year:2025,proof:'proofs/lanqiao.jpg',short:['蓝桥杯 · 三等奖','Lanqiao Cup · Third prize'],title:['第十六届蓝桥杯全国软件和信息技术专业人才大赛','16th Lanqiao Cup'],detail:['重庆赛区 Python 程序设计研究生组三等奖','Third Prize, Graduate Python Programming, Chongqing region']},
 {year:2021,proof:'proofs/modeling.jpg',short:['数学建模竞赛 · 重庆赛区一等奖','Mathematical modeling · First prize, Chongqing'],title:['全国大学生数学建模竞赛','China Undergraduate Mathematical Contest in Modeling'],detail:['重庆赛区本科组一等奖','First Prize, Undergraduate Division, Chongqing region']}
]
const patents=[
 {year:2023,title:['基于改进量子蚁群算法的 Spark 平台任务调度方法','Spark task scheduling with an improved quantum ant colony algorithm'],short:['Spark 任务调度','Spark scheduling'],detail:['授权公告 · 第三发明人','Granted · Third inventor'],code:'CN111459628B',date:'2023-11-28',record:'proofs/spark.png'},
 {year:2025,title:['一种粒球图粗化分类方法、系统、设备及介质','Granular-ball graph coarsening for classification'],short:['粒球图粗化分类','Granular-ball graph classification'],detail:['申请公布 · 第二发明人','Application published · Second inventor'],code:'CN119516231A',date:'2025-02-25',record:'proofs/granular.png'}
]

const tabs={
 home:['主场','Home'],profile:['球探报告','Profile'],honors:['荣誉展厅','Honors'],
 projects:['比赛集锦','Projects'],research:['学术研究','Research'],
 life:['赛场之外','Life']
}
const menuLabels=['','SCOUTING REPORT','TROPHY ROOM','MATCH HIGHLIGHTS','RESEARCH','OFF THE PITCH']
const groups={all:['全部','All'],science:['科研','Research'],tools:['开发','Development'],contest:['竞赛','Contests'],other:['其他','Other']}
// 仅在荣誉展厅收录，保留球探报告、首页和打印简历的原有选项。
const galleryDistinctions=[
 {year:2025,proof:'proofs/party-certificate.jpg',
  title:['重庆邮电大学优秀共产党员','Outstanding CPC Member, CQUPT'],
  detail:['中共重庆邮电大学委员会 · 2025 年 7 月','CPC Committee of CQUPT · July 2025'],
  caption:['荣誉证书','Certificate of recognition']},
 {year:2021,proof:'proofs/league-decision.jpg',
  title:['重庆邮电大学优秀共青团干部','Outstanding Youth League Officer, CQUPT'],
  detail:['2021 年度“五四”评优表彰 · 重邮青字〔2022〕13 号','2021 May Fourth honors · CQUPT Youth League decision No. 13 of 2022'],
  action:['查看决定','Decision'],caption:['表彰决定节选 · 第 1、12、13 页','Redacted decision · pp. 1, 12 and 13']},
 {year:2020,proof:'proofs/league-notice.jpg',
  title:['重庆邮电大学优秀共青团干部（公示）','Outstanding Youth League Officer, CQUPT (provisional list)'],
  detail:['2020 年度公示名单 · 公示期为 2021 年 4 月 28 日至 30 日','2020 provisional list · Posted April 28–30, 2021'],
  action:['查看公示','Notice'],caption:['评优公示节选 · 第 1 页','Redacted notice · p. 1']}
]
const galleryApplication={
 year:2026,record:'proofs/patent-receipt.jpg',code:'202610101487.5',date:'2026-01-26',
 title:['一种融合语义与结构信息的文本分类方法','A text classification method combining semantic and structural information'],
 short:['文本分类方法 · 申请已受理','Text classification · Application filed'],
 detail:['发明专利申请已受理 · 第一发明人','Patent application accepted for processing · First inventor'],
 action:['查看受理通知书','Filing receipt'],caption:['专利申请受理通知书节选','Patent application receipt · Redacted excerpt'],
 codeLabel:['申请号','Application No.']
}
// 跨学年汇总和没有确切年份的条目只进列表，不推定获奖年份。
const otherHonors=[
 {year:2026,icon:'honors',title:['重庆邮电大学学业特等奖学金','Special Class Academic Scholarship, CQUPT'],
  detail:['2026 年 · 重庆邮电大学','2026 · Chongqing University of Posts and Telecommunications']},
 {icon:'honors',title:['本科学业奖学金二等奖','Second Class Academic Scholarship · Undergraduate'],
  detail:['共 4 次，含 2020 年 11 月获奖记录','4 awards, including November 2020']},
 {icon:'honors',title:['硕士学业奖学金二等奖','Second Class Academic Scholarship · Master’s'],
  detail:['共 2 次','2 awards']},
 {icon:'honors',title:['校综合奖学金','University Comprehensive Scholarship'],detail:['共 2 次','2 awards']},
 {icon:'medal',title:['校级先进班集体','Outstanding Class · University level'],
  detail:['担任班长期间，所在班级获评 2 次','The class received this honor twice during my term as class monitor.']},
 {icon:'medal',title:['校级五四红旗团支部','May Fourth Red Flag Youth League Branch · University level'],
  detail:['担任班长期间，所在班级团支部获评 2 次','The class Youth League branch received this honor twice during my term as class monitor.']},
 {icon:'cert',title:['普通话水平测试','Putonghua Proficiency Test'],detail:['二级甲等','Level 2, Grade A']},
 {icon:'projects',title:['云互助工作室创新创业项目','Cloud Peer Tutoring Studio · Innovation and Entrepreneurship Project'],
  detail:['已结题','Completed']}
]
// 四个主分类各取首项进入展柜，其他荣誉通过列表筛选。
const collection=[
 {icon:'book',name:['学术论文','Publications'],items:publications.map(publication=>({
   title:[publication.project,publication.project],year:publication.year,publication
 }))},
 {icon:'honors',name:['荣誉表彰','Distinctions'],items:distinctions,extra:galleryDistinctions},
 {icon:'medal',name:['竞赛获奖','Competitions'],items:contests},
 {icon:'cert',name:['发明专利','Patents'],items:patents,extra:[galleryApplication]},
 {icon:'honors',name:['其他','Other'],items:otherHonors,listOnly:true},
]
const lifePosts=[
 {icon:'jersey',title:['足球日记','Football journal'],text:['红黑条纹，22 号。这是我为 YIFAN FC 选择的主场球衣。','Red and black stripes, number 22. My home kit for YIFAN FC.']},
 {icon:'life',title:['摄影相册','Photography'],text:null},
 {icon:'calendar',title:['旅行足迹','Travel notes'],text:null}
]

const projects = [
 {name:'GFork',group:'science',repo:'GFork',art:'images/gfork.png',paper,
  tags:['GNN','NLP','ESWA 2026'],
  summary:['把长短不一的短语连成图，用来判断一篇文章的类别。','A text classifier that connects phrases of different lengths in a graph.'],
},
 {name:'MGHRL',group:'science',repo:'ijcai',art:'images/mghrl.png',paper:mghrlPaper,
  tags:['PyTorch','Hypergraph','arXiv 2026'],
  summary:['用粒球构建多尺度超图，预测节点类别。','Node classification using granular balls at multiple scales in a hypergraph.'],
},
 {name:'Matrix',group:'tools',repo:'matrix',art:'images/matrix.png',
  tags:['C','QR','Linear Algebra'],
  summary:['用 C 语言实现 QR 迭代，求方阵的特征值和特征向量。','A compact C program for computing the eigenvalues and eigenvectors of a matrix.'],
}
];
// Public repository notes. Only show metrics reported by the corresponding source.
const projectNotes={
 GFork:{
  headline:['GFork 在 5 个文本分类数据集中的 4 个上取得了最高准确率。论文发表于《Expert Systems with Applications》。','GFork ranked first on four of five text classification benchmarks in a study published in Expert Systems with Applications.'],
  description:['同一名球员，在报道里可能先写作“22 号球员”，后面只用“他”。GFork 把短语当作节点，用共指关系连起这两处提及。模型筛掉关联较弱的边，再结合 BERT 的上下文信息和图神经网络的输出，判断文章类别。','A match report might introduce “the number 22 player” and later refer to him as “he.” GFork represents phrases as nodes and links mentions of the same person. It prunes weak edges and combines BERT context with graph features to classify the document.'],
  section:['论文与实验结果','Paper and results'],
  notes:['论文在 20 Newsgroups、R8、R52、Ohsumed 和 MR 上对比了 13 种基线方法。GFork 在其中 4 个数据集上准确率最高，在 Ohsumed 上比第二名高约 11 个百分点。','The study compared GFork with 13 baselines on 20 Newsgroups, R8, R52, Ohsumed and MR. GFork ranked first on four datasets. On Ohsumed it led the runner-up by about 11 percentage points.'],
  files:[['build_graph.py','图构建','Graph construction'],['models.py','门控融合','Gated fusion']],
  terms:'文本分类 短语 图神经网络 指代 共指 BERT aPPR Python PyTorch'
 },
 MGHRL:{
  headline:['MGHRL 在 7 个数据集上的节点分类平均准确率为 86.84%。预印本已在 arXiv 公开。','MGHRL achieved a mean node classification accuracy of 86.84% across seven datasets. The preprint is available on arXiv.'],
  description:['在论文引用网络里，一篇论文可以同时属于几个研究群体。MGHRL 按图的结构自适应地划分粒球，用超边连接同组节点，再把不同尺度的特征融合起来，预测每个节点的类别。','In a citation network, a paper can belong to several research communities. MGHRL groups nodes into granular balls based on graph structure, connects groups with hyperedges and combines features from different scales to predict node labels.'],
  section:['模型实现与预印本','Implementation and preprint'],
  notes:['AGHG.py 负责选择中心、分配节点和递归划分粒球。MGHN.py 中的融合模块先对齐相邻层的特征维度，再把不同尺度的信息传给注意力模块。','AGHG.py selects centers, assigns nodes and splits granular balls recursively. In MGHN.py, the fusion module aligns feature dimensions across neighboring levels before passing the combined features to attention blocks.'],
  files:[['MGHRL/AGHG.py','粒球划分','Ball splitting'],['MGHRL/models/MGHN.py','特征融合','Feature fusion']],
  terms:'粒球 超图 节点分类 多粒度 注意力 Python Cora PubMed CiteSeer Facebook BlogCatalog Flickr GitHub'
 },
 Matrix:{
  headline:['从一个二阶矩阵开始，逐轮查看 QR 迭代如何逼近两个特征值。','Follow the diagonal of a two-by-two matrix as QR iteration brings it closer to the two eigenvalues.'],
  description:['输入方阵的阶数和各行元素，程序会输出特征值和对应的特征向量。源码用施密特正交化完成 QR 分解，做 50 轮迭代后，取对角线上的数作为特征值的近似值。','The program reads a square matrix and prints its eigenvalues and eigenvectors. It uses Gram–Schmidt orthogonalization for QR decomposition and takes the diagonal after 50 iterations as an estimate of the eigenvalues.'],
  section:['计算方法','How the calculation works'],
  notes:['每一轮先把矩阵分解为 Q 和 R，再将乘法顺序调换，用 RQ 作为下一轮的输入。对上面的示例，两个特征值分别为 3 和 1，对应的特征向量可以取 (1, 1) 和 (1, −1)。','Each step factors the matrix into Q and R, then uses RQ as the next input. In the example above, the eigenvalues are 3 and 1, with corresponding eigenvectors (1, 1) and (1, −1).'],
  files:[['matrix/main.c','矩阵运算','Matrix operations']],
  terms:'QR 特征值 特征向量 线性代数 矩阵 施密特 eigenvalues eigenvectors'
 }
}
// MGHRL, arXiv:2609.05574v1, Tables 1–2. Dataset, nodes, edges, test accuracy (%).
const graphSizes=[['Cora',2708,10858,87.47],['PubMed',19717,88676,86.40],['CiteSeer',3327,9464,75.97],['Facebook',22470,85501,93.90],['BlogCatalog',5196,343486,92.88],['Flickr',7575,479476,84.29],['GitHub',37700,144501,86.96]]


for(const item of projects){
 const notes=projectNotes[item.name]
 Object.assign(item,notes,{detail:notes.description,branch:item.repo==='matrix'?'master':'main'})
}
