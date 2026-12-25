window.JUDGE = [
  { ch: 3, q: "有的数据库事务具有 ACID 属性，ACID 是指：原子性，一致性，隔离性和持久性。", a: true, exp: "ACID = Atomicity 原子性、Consistency 一致性、Isolation 隔离性、Durability 持久性，四个词都要会默写。" },
  { ch: 4, q: "目前 NoSQL 的含义是“Not only SQL”，而不是“No SQL”，它是为了适应大数据时代数据体量快速增长而生的。", a: true, exp: "NoSQL = Not only SQL，强调“不只是 SQL”，是关系数据库的补充而非替代；诞生背景正是数据体量、类型、并发的增长。" },
  { ch: 1, q: "NoSQL 数据库一般会提供实时数据采集、数据预处理、数据分析、数据挖掘和数据可视化等功能。", a: false, exp: "NoSQL 只负责数据的存储与查询。采集、预处理、分析、挖掘、可视化属于大数据平台的其他组件（如 Flume、Spark、报表工具）。" },
  { ch: 6, q: "MapReduce 设计的一个理念就是“计算向数据靠拢”，而不是“数据向计算靠拢”，因为移动数据需要大量的网络传输开销。", a: false, exp: "配套答案标为 ×。注意：这句话与 Hadoop 经典教材原话一致，从技术上讲是正确的（移动计算比移动数据更划算）。考试时若老师按配套答案判题则选 ×，建议先和老师确认。", doubt: true },
  { ch: 5, q: "Redis 不是键值对数据库，它属于内存数据库，主要用于处理大量数据的高访问负载应用，也常用于一些日志系统分析。", a: false, exp: "Redis 既是内存数据库，也是键值（Key-Value）数据库，两者并不矛盾；日志分析不是它的典型用途。" },
  { ch: 2, q: "在数据库系统设计中，CAP 一定不能兼容，最多只能同时满足其中的两个。", a: true, exp: "CAP 三者最多同时满足两个。分布式系统中分区容错 P 必选，所以实际是在 C 与 A 之间取舍。" },
  { ch: 3, q: "NoSQL 数据库经常使用 Paxos 算法，运用 Paxos 算法的目的是当主节点出现故障时，集群如何实现自动故障恢复的问题。", a: true, exp: "Paxos 是分布式一致性 / 选主算法，用于主节点故障时集群自动选举新主、恢复服务（HBase 用 ZooKeeper 实现类似功能）。" },
  { ch: 6, q: "Cassandra 数据库集合了 Amazon 的 Dynamo 数据库和 Apache 的 HBase 数据库的优点。", a: true, exp: "Cassandra 借鉴 Dynamo 的分布式架构（一致性哈希、副本、Gossip）和 Bigtable / HBase 的数据模型（列族、LSM 存储）。" },
  { ch: 6, q: "HBase 可以将大数据表进行垂直分割，形成不同的区域（region），并由不同的 RegionServer 进行管理。", a: false, exp: "HBase 的表按 RowKey 范围水平切分成 Region（按行切，不是按列垂直切）。" },
  { ch: 8, q: "Cypher 语言中对命令的大小写不敏感。", a: true, exp: "Cypher 的关键字（MATCH、WHERE、RETURN 等）不区分大小写；但标签、属性名、字符串值区分大小写。" }
];

window.SINGLE = [
  { ch: 4, q: "一般而言 NoSQL 数据库分为以下四种类型，请问 MongoDB 属于以下哪一种？", opts: ["键值数据库", "列族数据库", "文档型数据库", "图形数据库"], a: 2, exp: "MongoDB 以 BSON 文档存储，是文档型数据库；Redis 是键值，HBase / Cassandra 是列族，Neo4j 是图数据库。" },
  { ch: 3, q: "封锁是数据库（多用户使用）中所采用的常见并发控制，下列哪个不是预防死锁的方法？", opts: ["顺序加锁法", "超时法", "等待图法", "共享锁法"], a: 3, exp: "预防死锁：顺序加锁法、超时法、一次封锁法；等待图法是检测死锁；共享锁是锁的类型，不是预防死锁的方法。" },
  { ch: 6, q: "分布式文件系统 HDFS 采用了主从结构模型，由计算机集群中的多个节点构成，这些节点分为两类，一类存储元数据叫 ______，另一类存储具体数据叫 ______。", opts: ["数据节点，名称节点", "从节点，主节点", "名称节点，数据节点", "名称节点，主节点"], a: 2, exp: "NameNode（名称节点）存元数据，DataNode（数据节点）存实际数据块。先元数据后数据，顺序别写反。" },
  { ch: 3, q: "采用多副本冗余存储的优势不包含 ______。", opts: ["节约存储空间", "保证数据可靠性", "容易检查数据错误", "加快数据传输速度"], a: 0, exp: "多副本要占用成倍空间，不可能节约存储空间；可靠性、检错、就近加速读取都是优势。" },
  { ch: 3, q: "下列哪个特点不属于分布式数据库管理系统的特点？", opts: ["数据分片", "数据多副本", "一次写入多次读取", "数据安全"], a: 3, exp: "分片、多副本、一次写入多次读取都是分布式数据库特有的特点；“数据安全”是所有系统的通用要求。（配套答案为 D）" },
  { ch: 2, q: "根据 CAP 理论，假设系统中数据存在 n 个副本，但采用“读写分离”机制，只有一个副本可以接受写请求。若对于写操作，只要写完一个副本操作即为成功，则此时系统主要考虑了兼容 ______。", opts: ["CP", "AP", "CA", "以上都不对"], a: 2, exp: "配套答案为 C（CA）。注意：按 CAP 的常规理解，只写一个副本就返回成功、其余副本异步同步，是牺牲一致性保证可用性，应属于 AP（B），而且 CA 只适用于没有分区的单机系统。考试时以老师讲解为准，建议向老师确认此题。", doubt: true },
  { ch: 6, q: "以下对 Hadoop 的说法错误的是 ______。", opts: ["Hadoop 2.0 增加了 NameNode HA 和 Wire-compatibility 两个重大特性", "Hadoop 的核心是 HDFS 和 MapReduce", "Hadoop MapReduce 是针对谷歌 MapReduce 的开源实现，通常用于大规模数据集的并行计算", "Hadoop 是基于 Java 语言开发的，只支持 Java 语言编程"], a: 3, exp: "Hadoop 用 Java 开发，但通过 Hadoop Streaming / Pipes 可以用 Python、C++ 等语言编写 MapReduce 程序，“只支持 Java”错误。" },
  { ch: 6, q: "以下描述不正确的是 ______。", opts: ["HBase：分布式存储、易扩展，可以实现事务、多表查询等机制", "ZooKeeper：针对谷歌 Chubby 的一个开源实现，是高效可靠的协同工作系统", "Hive：一个基于 Hadoop 的数据仓库工具，用于对 Hadoop 文件中的数据集进行数据整理", "HDFS：分布式文件系统，是 Hadoop 项目的两大核心之一，是谷歌 GFS 的开源实现"], a: 0, exp: "HBase 只保证单行事务，不支持多表 join / 多表事务，A 的描述错误；B、C、D 都正确。" },
  { ch: 2, q: "2008 年 eBay 架构师 Dan Pritchett 提出针对大型网站的 BASE 原则，以下哪一个不属于 BASE 的含义？", opts: ["Basically available", "Access anywhere", "Soft-state", "Eventual consistency"], a: 1, exp: "BASE = Basically Available（基本可用）、Soft-state（软状态）、Eventually consistent（最终一致）。Access anywhere 是干扰项。" },
  { ch: 6, q: "假设已经配置好环境变量，启动 Hadoop 和关闭 Hadoop 的命令分别是 ______。", opts: ["start-hdfs.sh，stop-dfs.sh", "start-dfs.sh，stop-dfs.sh", "start-dfs.sh，stop-hdfs.sh", "start-hdfs.sh，stop-hdfs.sh"], a: 1, exp: "启动 HDFS 用 start-dfs.sh，关闭用 stop-dfs.sh（成对出现，不要写反）。" },
  { ch: 6, q: "Cassandra 数据库的底层核心技术是 Amazon Dynamo，下列关于 Dynamo 描述不正确的是 ______。", opts: ["基于一致性哈希算法的拓扑划分保证节点对称", "多副本策略使得节点增减时会影响节点的存储范围，但只会影响相邻节点", "用户须在写完全部 N 个副本时再返回写入成功以保证数据的一致性", "一般采用暗示移交策略进行故障处理"], a: 2, exp: "Dynamo 采用可调一致性（W 个副本写成功即可返回），并不要求写完全部 N 个副本；A、B、D 均正确。" },
  { ch: 8, q: "下列选项中，不属于 Neo4j 的特点的是 ______。", opts: ["基于 Java 语言的图数据库系统", "强大的图处理和查询搜索能力", "支持比较严格的事务处理机制和数据的强一致性", "分布式部署能力强"], a: 3, exp: "Neo4j 以单机为主，分布式部署能力弱；它是 Java 开发、支持 ACID、图查询能力强。" },
  { ch: 7, q: "MongoDB 中有记录考生信息的数据表 stuscore，字段 province 记录省份，subject 数组中的 name 记录科目、score 记录成绩。要查询广东省所有科目的平均成绩，正确的查询语句是 ______。", opts: ["db.stuscore.aggregate({$match:{province:\"guang dong\"}},{$unwind:\"$subject\"},{$group:{_id:{province:\"$province\",sbjname:\"$subject.name\"},per:{$avg:\"$subject.score\"}}})", "db.stuscore.aggregate({$match:{province:\"guang dong\"}},{{$group:{_id:{province:\"$province\",sbjname:\"$subject.name\"},per:{$avg:\"$subject.score\"}}})", "db.stuscore.aggregate({$match:{subject:\"guang dong\"}},{$unwind:\"$province\"},{$group:{_id:{province:\"$province\",sbjname:\"$subject.name\"},per:{$avg:\"$subject.score\"}}})", "db.stuscore.aggregate({$match:{province:\"guang dong\",subject.name:\"english\"}},{$unwind:\"$subject\"},{$group:{_id:{province:\"$province\",sbjname:\"$subject.name\"},per:{$avg:\"$subject.score\"}}})"], a: 0, exp: "A：先 $match 筛广东省 → $unwind 展开 subject 数组 → $group 按省份和科目求平均，正确。B 缺 $unwind 且多一层花括号；C 字段写反；D 多了 english 限定，不是“所有科目”。" },
  { ch: 7, q: "MongoDB 不支持以下哪类存储引擎？", opts: ["WiredTiger", "MyCat", "In-Memory", "MMAPv1"], a: 1, exp: "MongoDB 支持 WiredTiger（默认）、In-Memory、MMAPv1；MyCat 是 MySQL 分库分表中间件，与 MongoDB 无关。" },
  { ch: 5, q: "下列 NoSQL 数据库中，在 CentOS 中不能通过 JPS 命令查询到运行进程的是 ______。", opts: ["Redis", "HBase", "Cassandra", "Neo4j"], a: 0, exp: "JPS 只列出 Java 虚拟机进程。HBase、Cassandra、Neo4j 都是 Java 程序，Redis 是 C 语言程序，查不到。" }
];

window.CALC = [
  {
    no: 1, ch: 5, title: "Redis 缓存内存估算与命中率",
    given: ["Hash 结构缓存 8000 万条，key 平均 40 B，value 平均 220 B，每条额外开销 60 B，jemalloc 碎片系数 1.1。"],
    parts: [
      { q: "全部缓存共需多少内存？24 GB 是否够用？", steps: ["每条占用 = key + value + 额外开销 = 40 + 220 + 60 = 320 B", "纯数据总量 = 8000 万 × 320 B = 25,600,000,000 B = 25.6 GB", "考虑碎片：25.6 GB × 1.1 = 28.16 GB", "28.16 GB > 24 GB，不够用"], ans: "共需约 28.16 GB，24 GB 不够用。" },
      { q: "若不够用，在 LRU 淘汰下该实例的缓存命中率上限约为多少？", steps: ["能放下的数据量 = 24 GB ÷ 1.1（碎片）≈ 21.8 GB，或直接用比例 24 ÷ 28.16", "命中率上限 = 24 ÷ 28.16 ≈ 0.852"], ans: "命中率上限约 85.2%（前提是留下来的都是最热数据；若访问均匀则命中率低于此值）。" }
    ]
  },
  {
    no: 2, ch: 5, title: "Redis Cluster 扩容的槽与 key 迁移",
    given: ["16384 个哈希槽，3 主 3 从扩容为 4 主 4 从，约 1 亿个 key。"],
    parts: [
      { q: "扩容后每个主节点平均负责多少槽？需要迁移的槽占比多少？", steps: ["扩容后每主节点槽数 = 16384 ÷ 4 = 4096", "新节点要接管 4096 个槽，这些槽都来自原有 3 个节点", "迁移占比 = 4096 ÷ 16384 = 25%"], ans: "每个主节点平均 4096 个槽；需迁移 4096 个槽，占 25%。" },
      { q: "按比例计算，本次需要迁移多少 key？", steps: ["key 随槽迁移，迁移比例与槽相同 = 25%", "1 亿 × 25% = 2500 万"], ans: "约 2500 万个 key。" },
      { q: "平均每个槽承载多少 key？若部分槽的 key 数量远超平均值，迁移时会带来什么问题？", steps: ["平均每槽 key 数 = 1 亿 ÷ 16384 ≈ 6104", "问题：某个大槽迁移时 MIGRATE 需逐个 key 同步搬运，耗时长、源节点与目标节点负载高", "迁移期间该槽的请求会收到 ASK 重定向，延迟抖动甚至超时；迁移任务可能失败需要重试", "应对：先用哈希标签 / 拆分大 key 降低倾斜，低峰期分批迁移，监控迁移进度"], ans: "平均约 6104 个 key / 槽。倾斜会导致大槽迁移耗时长、节点压力集中、请求重定向和延迟抖动，应在低峰分批迁移并提前消除数据倾斜。" }
    ]
  },
  {
    no: 3, ch: 6, title: "HBase Region 数量与 RegionServer 规划",
    given: ["订单流水原始数据 6 TB，每个 Region 规划承载 8 GB 有效数据，每台 RegionServer 不超过 60 个 Region。"],
    parts: [
      { q: "该表大致需要划分多少个 Region？", steps: ["6 TB ≈ 6000 GB", "Region 数 = 6000 GB ÷ 8 GB = 750"], ans: "约 750 个 Region。" },
      { q: "至少需要多少台 RegionServer？", steps: ["每台最多 60 个 Region", "750 ÷ 60 = 12.5，向上取整"], ans: "至少 13 台 RegionServer。" },
      { q: "若 RowKey 设计为“时间戳倒序 + 订单号”，分析写入在各 Region 上的分布情况，并给出改进方案。", steps: ["时间戳倒序后，最新的订单 RowKey 最小，永远落在字典序最前面的那个 Region", "所有新写入集中在一个 Region → 写热点，它所在的 RegionServer 成瓶颈，其他节点空闲", "该 Region 会不断增大、分裂，产生额外的分裂和迁移开销", "改进：在 RowKey 前加 N 个随机 / 哈希前缀（salt），如 hash(订单号) % N + 时间戳倒序 + 订单号，并预分区成 N 个 Region", "查询时按前缀查或并发查 N 个前缀，写入均匀分布到 N 个 Region"], ans: "写入全部集中在最新时间所在的 Region 形成写热点；改进方案是加盐 / 哈希前缀 + 预分区，使写入均匀分布。" }
    ]
  },
  {
    no: 4, ch: 6, title: "HBase MemStore 刷写与小文件问题",
    given: ["5 台 RegionServer 共 200 个 Region，全局写入 500 MB/s 且均匀分布，单个 Region 的 MemStore 刷写阈值 128 MB。"],
    parts: [
      { q: "单个 Region 平均每隔多久触发一次刷写？", steps: ["单个 Region 的写入速率 = 500 MB/s ÷ 200 = 2.5 MB/s", "刷写间隔 = 128 MB ÷ 2.5 MB/s = 51.2 s"], ans: "约 51.2 秒刷写一次。" },
      { q: "按每天 86400 秒计，每台 RegionServer 每天大约产生多少个 HFile？", steps: ["每台 RegionServer 承载 200 ÷ 5 = 40 个 Region", "每个 Region 每天刷写 86400 ÷ 51.2 ≈ 1687.5 次", "每台每天 HFile 数 = 40 × 1687.5 = 67,500 个"], ans: "每台 RegionServer 每天约产生 67,500 个 HFile。" },
      { q: "该量级的小文件会对读写性能产生什么影响？给出两种缓解手段。", steps: ["影响：读取时要打开并查找大量 HFile，读延迟升高；HFile 过多触发频繁的 compaction，占用大量 CPU 和磁盘 IO", "影响：HDFS 上小文件过多，NameNode 元数据内存压力大", "手段一：减少 Region 数量或调大 MemStore 刷写阈值，让每次刷写生成更大的 HFile，降低刷写频率", "手段二：优化 compaction（合理设置 Minor Compaction 的文件数阈值、定期 Major Compaction），或使用 BulkLoad 直接生成 HFile 绕过 MemStore"], ans: "小文件导致读放大、频繁合并、NameNode 压力大；可通过减少 Region / 调大刷写阈值，以及优化 Compaction 或 BulkLoad 缓解。" }
    ]
  },
  {
    no: 5, ch: 7, title: "MongoDB 集合容量、分片数与 chunk 数",
    given: ["约 20 亿个文档，平均每个文档 1.2 KB（含 BSON 开销）；3 个二级索引，每个文档每个索引约 80 B；单分片有效数据不超过 1.5 TB；chunk 大小 64 MB。"],
    parts: [
      { q: "集合数据、索引各占多少容量？合计多少？", steps: ["数据量 = 20 亿 × 1.2 KB = 2.4 × 10^9 KB = 2.4 TB（约 2.46 × 10^12 B）", "索引量 = 20 亿 × 3 × 80 B = 4.8 × 10^11 B = 480 GB", "合计 = 2.4 TB + 0.48 TB = 2.88 TB"], ans: "数据约 2.4 TB，索引约 480 GB，合计约 2.88 TB。" },
      { q: "按单分片容量上限，至少需要几个分片？", steps: ["2.88 TB ÷ 1.5 TB = 1.92", "向上取整为 2"], ans: "至少 2 个分片。" },
      { q: "数据部分大约拆分为多少个 chunk？平均每个分片承载多少个？", steps: ["chunk 数 = 数据量 ÷ 64 MB = 2.4 × 10^9 KB ÷ 65,536 KB ≈ 36,621", "每个分片承载 = 36,621 ÷ 2 ≈ 18,311"], ans: "约 3.7 万个 chunk（36,621），平均每个分片约 1.8 万个。" }
    ]
  },
  {
    no: 6, ch: 7, title: "MongoDB 分片均衡迁移",
    given: ["集合分为 2 个分片，每个约 1.44 TB；其中一个分片比其他分片多出 3% 的数据，均衡器限速 100 MB/s。"],
    parts: [
      { q: "本次需要迁移多少数据？", steps: ["多出的数据 = 1.44 TB × 3% = 0.0432 TB ≈ 43.2 GB ≈ 4.3 × 10^4 MB"], ans: "约 43.2 GB（约 43,200 MB）。" },
      { q: "迁移大约需要多长时间？", steps: ["时间 = 43,200 MB ÷ 100 MB/s = 432 s"], ans: "约 432 秒，即 7.2 分钟。" },
      { q: "迁移期间对线上读写有什么影响？为什么不宜安排在业务高峰？", steps: ["迁移要复制 chunk 数据和索引到目标分片，占用网络带宽、磁盘 IO 和 CPU", "迁移中的 chunk 会被短暂锁定（迁移完成时需原子切换），落到该 chunk 的读写会阻塞或重试，产生延迟抖动", "迁移会与业务争抢磁盘和网络资源，高峰期业务对延迟敏感，抖动会被放大，甚至引起超时和副本集同步延迟", "限速 100 MB/s 就是为了控制影响，应安排在业务低峰期"], ans: "迁移消耗 IO / 网络 / CPU，迁移中的 chunk 读写短暂阻塞，造成延迟抖动；高峰期会影响业务响应，应放在低峰期并限速。" }
    ]
  },
  {
    no: 7, ch: 8, title: "Cypher 变长路径 count 统计",
    given: ["Account 节点和 TRANSFER 有向关系：A→B 1 笔，A→C 1 笔，B→C 2 笔，C→D 1 笔，D→A 1 笔。执行 MATCH p=(a:Account {id:'A'})-[:TRANSFER*1..2]->(b:Account) RETURN count(p)"],
    parts: [
      { q: "该语句返回多少行？", steps: ["1 跳：A→B、A→C，共 2 条路径", "2 跳：A→B→C（B→C 有 2 条平行关系，所以是 2 条路径）、A→C→D（1 条），共 3 条", "合计 2 + 3 = 5"], ans: "返回 5。" },
      { q: "将 *1..2 改为 *1..3 后返回多少行？", steps: ["在前面的基础上增加 3 跳：A→B→C→D（2 条，因为 B→C 有 2 条）、A→C→D→A（1 条）", "合计 5 + 3 = 8"], ans: "返回 8。" },
      { q: "若改为 RETURN count(DISTINCT b)，*1..2 时的结果为多少？它与 count(p) 的差异说明了什么？", steps: ["1~2 跳能到达的终点：B、C、D，共 3 个不同节点", "count(p) = 5 统计的是路径条数，B→C 的两条平行关系会产生两条不同路径；count(DISTINCT b) = 3 统计的是不同终点", "差异说明：count(p) 会把到达同一节点的多条路径分别计数，统计“有多少种走法”用 count(p)，统计“能到达多少人”用 count(DISTINCT 节点)"], ans: "返回 3。count(p) 数的是路径（5），count(DISTINCT b) 数的是不同的终点节点（3）；平行关系会让路径数大于节点数。" }
    ]
  },
  {
    no: 8, ch: 8, title: "图数据库存储容量估算",
    given: ["2000 万个节点、4 亿条关系；节点记录开销约 15 B，关系记录约 34 B；每节点 3 个属性 × 20 B，每条关系 1 个属性 × 40 B；页对齐与预留系数 1.3。"],
    parts: [
      { q: "节点、节点属性、关系、关系属性各占多少容量？", steps: ["节点记录 = 2000 万 × 15 B = 3 × 10^8 B = 300 MB", "节点属性 = 2000 万 × 3 × 20 B = 1.2 × 10^9 B = 1.2 GB", "关系记录 = 4 亿 × 34 B = 1.36 × 10^10 B = 13.6 GB", "关系属性 = 4 亿 × 40 B = 1.6 × 10^10 B = 16 GB"], ans: "节点记录 300 MB、节点属性 1.2 GB、关系记录 13.6 GB、关系属性 16 GB。" },
      { q: "总存储量约为多少？", steps: ["小计 = 0.3 + 1.2 + 13.6 + 16 = 31.1 GB", "总存储 = 31.1 GB × 1.3 ≈ 40.4 GB"], ans: "约 40.4 GB。" },
      { q: "从结果看容量瓶颈在哪一部分？给出两条优化建议。", steps: ["关系部分（记录 + 属性）= 29.6 GB，占总量的 95% 左右，瓶颈在关系及其属性", "建议一：合并平行关系，把同一对节点之间的多条关系合并成一条并用属性记录笔数 / 总金额，减少关系条数", "建议二：精简关系属性——用整数时间戳代替字符串、缩短属性名、去掉可由节点推导出的冗余属性，并避免在关系属性上建索引"], ans: "瓶颈是关系记录与关系属性（约 29.6 GB，占 95%）；可合并平行关系、精简关系属性来优化。" }
    ]
  }
];
