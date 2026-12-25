window.CHAPTERS = [
{
  id: 1, title: "绪论", en: "Introduction",
  blocks: [
    { type: "p", text: "本章回答三个问题：大数据有什么特征？关系型数据库为什么扛不住？大数据存储靠哪些技术？考试主要出判断题和简答题。" },
    { type: "h", text: "1. 大数据的特征（4V / 5V）" },
    { type: "table", head: ["特征", "含义", "例子"], rows: [
      ["Volume 规模大", "数据量达到 TB / PB / EB 级", "核酸检测每天数千万条记录"],
      ["Velocity 速度快", "产生和处理速度快，要求实时或准实时", "网约车每 5 秒上报一次位置"],
      ["Variety 类型多", "结构化、半结构化、非结构化并存", "病历、日志、图片、JSON"],
      ["Value 价值密度低", "单条价值低，需要整体分析才能提炼价值", "海量日志中找出少量欺诈行为"],
      ["Veracity 真实性（5V 才有）", "数据质量参差不齐，需要清洗", "传感器丢包、重复上报"]
    ]},
    { type: "h", text: "2. 关系型数据库面临的挑战" },
    { type: "list", items: [
      "<b>数据体量爆炸</b>：单机磁盘和内存有限，一张表上亿行后查询性能急剧下降。",
      "<b>数据类型多样</b>：关系表要求先定义表结构（schema），而网页、日志、JSON 等半结构化数据字段不固定。",
      "<b>并发访问高</b>：社交、电商峰值每秒几十万次请求，单机数据库连接数有限。",
      "<b>扩展性差</b>：关系库主要靠“换更强的机器”纵向扩展（Scale Up），成本高；大数据需要“加更多普通机器”横向扩展（Scale Out）。",
      "<b>事务代价高</b>：跨表、跨节点保证 ACID 代价很大，而很多互联网业务可以接受最终一致。"
    ]},
    { type: "h", text: "3. 大数据存储的关键技术" },
    { type: "list", items: [
      "<b>分布式文件系统</b>：把大文件切成块存到多台机器上（HDFS）。",
      "<b>NoSQL 数据库</b>：键值、列族、文档、图四类，牺牲部分一致性换取扩展性和性能。",
      "<b>NewSQL 数据库</b>：既支持 SQL 和事务，又能横向扩展（Spanner、TiDB）。",
      "<b>云存储与数据湖</b>：对象存储（S3、OSS）统一存放结构化与非结构化数据。"
    ]},
    { type: "callout", kind: "must", title: "必背结论", items: [
      "大数据存储系统的核心要求：<b>可扩展（横向扩展）、高可用（多副本）、高性能（并行处理）、开放易用</b>。",
      "NoSQL 数据库只负责“存与查”，<b>不提供</b>实时采集、数据预处理、分析挖掘、可视化等功能（这些属于大数据平台的计算与分析层）。"
    ]},
    { type: "callout", kind: "warn", title: "易错点", items: [
      "判断题：“NoSQL 数据库一般会提供实时数据采集、数据预处理、数据分析、数据挖掘和数据可视化功能” → <b>错误</b>。",
      "纵向扩展（Scale Up）与横向扩展（Scale Out）不要混淆，大数据强调的是横向扩展。"
    ]}
  ]
},
{
  id: 2, title: "数据库发展史", en: "History",
  blocks: [
    { type: "p", text: "本章重点是 CAP 和 BASE 两大理论，以及它们出现的历史背景，这是单选、判断、简答的高频考点。" },
    { type: "h", text: "1. 数据库发展的几个阶段" },
    { type: "table", head: ["阶段", "代表模型 / 技术", "特点"], rows: [
      ["第一代（1960s）", "层次模型（IMS）、网状模型（CODASYL）", "用指针连接记录，查询快但结构不灵活"],
      ["第二代（1970s）", "关系模型（Codd 提出）、SQL", "表结构、ACID 事务、SQL 标准化，至今仍是主流"],
      ["第三代（1980s–90s）", "面向对象数据库、对象-关系数据库、XML 数据库", "试图处理复杂数据类型，未能取代关系库"],
      ["NoSQL（2009 前后）", "键值、列族、文档、图数据库", "应对海量数据、高并发、灵活模式，放弃强事务"],
      ["NewSQL（2011 前后）", "Spanner、TiDB、OceanBase、CockroachDB", "兼得 SQL/ACID 与水平扩展"]
    ]},
    { type: "h", text: "2. CAP 理论" },
    { type: "list", items: [
      "<b>C 一致性（Consistency）</b>：所有节点在同一时刻看到的数据相同（强一致性）。",
      "<b>A 可用性（Availability）</b>：每个请求都能在合理时间内收到非错误的响应。",
      "<b>P 分区容错性（Partition tolerance）</b>：节点之间网络断开（分区）时系统仍能继续运行。",
      "结论：三者<b>不能同时满足，最多同时满足两个</b>。分布式系统中网络分区不可避免（P 必选），所以实际是在 C 与 A 之间做取舍。"
    ]},
    { type: "table", head: ["组合", "含义", "典型系统"], rows: [
      ["CP", "保证一致性，分区时拒绝部分请求（牺牲可用性）", "HBase、ZooKeeper、MongoDB（默认写关注多数派）"],
      ["AP", "保证可用，允许各副本暂时不一致（最终一致）", "Cassandra、Dynamo、Riak"],
      ["CA", "没有分区，只存在于单机系统", "单机 MySQL / Oracle"]
    ]},
    { type: "h", text: "3. BASE 理论" },
    { type: "list", items: [
      "2008 年 eBay 架构师 <b>Dan Pritchett</b> 提出，是对 CAP 中 AP 的延伸，核心是<b>用最终一致性换取可用性和性能</b>。",
      "<b>基本可用（Basically Available）</b>：系统能基本运行、一直提供服务，允许损失部分响应时间或功能。",
      "<b>软状态（Soft-state）</b>：系统不要求一直保持强一致，允许数据存在中间状态。",
      "<b>最终一致性（Eventual consistency）</b>：经过一段时间后，所有副本的数据最终会达到一致。"
    ]},
    { type: "callout", kind: "must", title: "必背结论", items: [
      "CAP：最多同时满足两个；分布式系统 P 必选，所以实际上在 C 与 A 之间权衡。",
      "BASE：Basically Available、Soft-state、Eventually consistent；与 ACID 方向相反，强调弱一致 / 最终一致。",
      "“只要写完一个副本就返回成功” → 放弃强一致、保证响应 → 属于 <b>AP</b>（BASE 的思想）。"
    ]},
    { type: "callout", kind: "warn", title: "易错点", items: [
      "单选题“以下哪一个不属于 BASE 的含义”中，<b>Access anywhere</b> 是干扰项。",
      "BASE 是 ACID 的“反方向”：ACID 要求强一致、无中间状态；BASE 允许中间状态、最终一致。"
    ]}
  ]
},
{
  id: 3, title: "数据库基本原理", en: "Principles",
  blocks: [
    { type: "p", text: "本章是所有数据库的公共基础：事务 ACID、并发控制与死锁、分布式数据库的特点、数据分片与多副本、一致性哈希。" },
    { type: "h", text: "1. 事务的 ACID 属性" },
    { type: "table", head: ["属性", "含义", "通俗理解"], rows: [
      ["原子性 Atomicity", "事务中的操作要么全部执行，要么全部不执行", "转账：扣款和到账必须同时成功或同时失败"],
      ["一致性 Consistency", "事务前后数据都处于合法状态，满足完整性约束", "转账前后两人总金额不变"],
      ["隔离性 Isolation", "并发事务之间互不干扰，像串行执行一样", "两个事务同时改同一账户不会乱"],
      ["持久性 Durability", "事务提交后修改永久保存，即使系统故障也不丢失", "提交后断电数据也在"]
    ]},
    { type: "h", text: "2. 并发控制与死锁" },
    { type: "list", items: [
      "<b>封锁</b>是最常见的并发控制手段：共享锁（S 锁 / 读锁）允许其他事务读，排他锁（X 锁 / 写锁）独占资源；两段锁协议（2PL）保证可串行化。",
      "<b>死锁</b>：两个事务互相等待对方持有的锁，都无法继续。",
      "预防死锁的方法：<b>一次封锁法 / 顺序加锁法</b>（所有事务按同一顺序加锁）、<b>超时法</b>（等待超过时间就回滚）。",
      "<b>等待图法</b>：属于死锁的检测与解除，周期性构造等待图，发现回路就回滚某个事务。",
      "<b>活锁</b>：某事务永远等不到锁，解决方法是先来先服务（FCFS）。"
    ]},
    { type: "h", text: "3. 分布式数据库管理系统的特点" },
    { type: "list", items: [
      "<b>数据分片</b>：把全局数据按水平（按行）或垂直（按列）切分到多个节点。",
      "<b>数据多副本</b>：同一份数据保存多个副本，提高可靠性和读取速度。",
      "<b>一次写入多次读取</b>：写一次，多个副本 / 多个用户可以读，适合读多写少场景。",
      "另外还有：分布式查询处理、分布式事务、位置透明与复制透明等。"
    ]},
    { type: "h", text: "4. 多副本冗余存储" },
    { type: "list", items: [
      "优势：<b>保证数据可靠性</b>（某节点坏了数据不丢）、<b>容易检查数据错误</b>（对比副本）、<b>加快数据传输速度</b>（就近读取、并行读取）。",
      "代价：<b>占用更多存储空间</b>、需要维护副本之间的一致性。",
      "副本一致性常用 <b>Quorum（N、W、R）</b> 控制：N 个副本，写成功 W 个，读 R 个，当 <b>W + R &gt; N</b> 时读到的必定是最新数据。"
    ]},
    { type: "h", text: "5. 一致性哈希" },
    { type: "list", items: [
      "普通哈希取模：节点数变化时几乎所有 key 都要重新映射；<b>一致性哈希</b>把节点和 key 都映射到 0 ~ 2^32 的哈希环上，key 顺时针找最近的节点。",
      "优点：节点加入 / 退出时<b>只影响相邻节点</b>的数据，其他节点不变。",
      "数据倾斜问题用<b>虚拟节点</b>解决（每个物理节点对应多个虚拟节点）。"
    ]},
    { type: "callout", kind: "must", title: "必背结论", items: [
      "预防死锁：顺序加锁法、超时法；等待图法是<b>检测</b>死锁；共享锁法不是预防死锁的方法。",
      "多副本的优势不包括“节约存储空间”。",
      "W + R &gt; N 保证强一致读；W = 1 就返回成功属于最终一致（AP）。"
    ]},
    { type: "callout", kind: "warn", title: "易错点", items: [
      "“数据安全”是所有系统的通用要求，不是分布式数据库管理系统特有的特点（配套答案选 D）。",
      "HBase 的 Region 是按行键范围<b>水平切分</b>，不是垂直切分。"
    ]}
  ]
},
{
  id: 4, title: "NoSQL 数据库", en: "NoSQL",
  blocks: [
    { type: "p", text: "本章是全书的总纲：NoSQL 是什么、为什么出现、四大类型、与关系型数据库的对比。简答题“NoSQL 的主要特点”几乎必考。" },
    { type: "h", text: "1. NoSQL 的含义与产生背景" },
    { type: "list", items: [
      "NoSQL 现在的含义是 <b>“Not only SQL”</b>（不只是 SQL），而不是“No SQL”（不要 SQL）。",
      "产生原因：数据体量快速增长、数据类型多样、并发访问高、需要横向扩展——这些恰恰是关系数据库的短板。",
      "核心思想：放弃部分强一致性 / 事务能力，换取<b>高可扩展、高可用、高性能</b>。"
    ]},
    { type: "h", text: "2. NoSQL 的四大类型" },
    { type: "table", head: ["类型", "数据模型", "典型产品", "适用场景"], rows: [
      ["键值数据库", "key → value，value 不关心结构", "Redis、Memcached、DynamoDB", "缓存、会话、计数器、购物车"],
      ["列族数据库", "行键 → 列族 → 限定符 → 值（宽表、稀疏）", "HBase、Cassandra", "海量写入、日志、时序数据、订单流水"],
      ["文档数据库", "JSON / BSON 文档，模式灵活", "MongoDB、CouchDB", "字段多变的业务：病历、商品、用户画像"],
      ["图数据库", "节点、边、属性", "Neo4j、JanusGraph", "社交关系、推荐、反欺诈、知识图谱"]
    ]},
    { type: "h", text: "3. NoSQL 与关系型数据库的对比（简答标准答案）" },
    { type: "list", items: [
      "NoSQL 采用<b>非关系的数据模型</b>（键值、列族、文档、图）。",
      "<b>弱化模式或表结构</b>、<b>弱化完整性约束</b>、<b>弱化甚至取消事务机制</b>。",
      "可能无法支持，或不能完整地支持 SQL 语句。",
      "目的是实现强大的<b>分布式部署能力</b>——一般包括分区容错性、伸缩性和访问效率（可用性）等。"
    ]},
    { type: "table", head: ["对比项", "关系型数据库", "NoSQL 数据库"], rows: [
      ["数据模型", "二维表，先定义 schema", "键值 / 列族 / 文档 / 图，模式灵活"],
      ["事务", "ACID 强事务", "弱事务或无事务，最终一致"],
      ["扩展方式", "纵向扩展为主", "横向扩展（加节点）"],
      ["查询语言", "标准 SQL", "各自 API / 查询语言（CQL、Cypher、MongoDB 查询）"],
      ["典型场景", "强一致业务：账务、订单", "海量、高并发、多变的互联网业务"]
    ]},
    { type: "callout", kind: "must", title: "必背结论", items: [
      "NoSQL 三大基石：<b>CAP、BASE、最终一致性</b>。",
      "MongoDB 是<b>文档型</b>数据库；Redis 是<b>键值</b>数据库（也是内存数据库）；HBase、Cassandra 是列族；Neo4j 是图数据库。"
    ]},
    { type: "callout", kind: "warn", title: "易错点", items: [
      "判断题“Redis 不是键值对数据库，它属于内存数据库” → <b>错误</b>，Redis 既是键值数据库也是内存数据库。",
      "NoSQL 不是“不要 SQL”，而是“不只是 SQL”。"
    ]}
  ]
},
{
  id: 5, title: "键值数据库实例：Redis", en: "Redis",
  blocks: [
    { type: "p", text: "Redis 是内存键值数据库，处理大量数据的高访问负载，常用于缓存、计数器、排行榜、分布式锁。考试常考数据类型、持久化、淘汰策略、集群和内存估算。" },
    { type: "h", text: "1. 数据类型与典型场景" },
    { type: "table", head: ["类型", "说明", "典型场景"], rows: [
      ["String", "字符串 / 数字，最大 512 MB", "缓存、计数器、分布式锁"],
      ["Hash", "字段-值映射", "对象缓存（购物车、用户信息）"],
      ["List", "有序、可重复的链表", "消息队列、最新列表"],
      ["Set", "无序、不重复", "标签、共同好友、去重"],
      ["ZSet", "带分数的有序集合", "排行榜、延时队列"],
      ["其他", "Bitmap、HyperLogLog、Geo、Stream", "签到、UV 统计、附近的人、消息流"]
    ]},
    { type: "h", text: "2. 持久化" },
    { type: "list", items: [
      "<b>RDB</b>：定时快照，fork 子进程把内存写入紧凑的二进制文件；恢复快、文件小，但两次快照之间的数据可能丢失。",
      "<b>AOF</b>：追加写命令日志；appendfsync 取 always / everysec / no，everysec 兼顾性能与安全；文件过大时触发 AOF 重写。",
      "<b>混合持久化</b>（4.0+）：RDB 头 + AOF 增量，兼顾恢复速度和数据完整性。"
    ]},
    { type: "h", text: "3. 过期删除与内存淘汰" },
    { type: "list", items: [
      "过期删除：<b>惰性删除</b>（访问时检查）+ <b>定期删除</b>（随机抽样清理）。",
      "内存淘汰策略（maxmemory-policy）：noeviction（不淘汰，写入报错）、allkeys-lru / volatile-lru（最近最少使用）、allkeys-lfu（最不经常使用）、volatile-ttl（快过期的先淘汰）、random。"
    ]},
    { type: "h", text: "4. 高可用与集群" },
    { type: "list", items: [
      "<b>主从复制</b>：主写从读，异步复制；<b>哨兵（Sentinel）</b>监控主节点，自动故障转移。",
      "<b>Redis Cluster</b>：去中心化集群，共 <b>16384 个哈希槽</b>，slot = CRC16(key) mod 16384；每个主节点负责一部分槽，每个主节点挂从节点；节点间用 Gossip 协议通信。",
      "请求落到其他节点时返回 <b>MOVED</b>（槽已确定归属）或 <b>ASK</b>（槽正在迁移）重定向。"
    ]},
    { type: "h", text: "5. 内存估算公式" },
    { type: "callout", kind: "must", title: "公式", items: [
      "每条记录占用 = key 长度 + value 长度 + 额外开销（redisObject、dictEntry、SDS 头等）",
      "总内存 = 每条占用 × 条数 × 内存碎片系数（jemalloc 约 1.1）",
      "缓存命中率上限 = 可用内存 ÷ 实际所需内存"
    ]},
    { type: "callout", kind: "warn", title: "易错点", items: [
      "Redis 是 C 语言写的，在 CentOS 中<b>不能用 JPS 命令查到进程</b>（JPS 只看 Java 进程：HBase、Cassandra、Neo4j 都能查到）。",
      "哈希槽总数是 <b>16384</b>；扩容后每个主节点平均负责 16384 ÷ 主节点数 个槽。"
    ]}
  ]
},
{
  id: 6, title: "列族数据库：HBase 与 Cassandra", en: "HBase / Cassandra",
  blocks: [
    { type: "p", text: "本章是全书分值最重的部分：Hadoop / HDFS / MapReduce、HBase 架构与数据模型、RowKey 设计、Cassandra 与 Dynamo。简答“HBase 各功能组件”几乎必考。" },
    { type: "h", text: "1. Hadoop 生态" },
    { type: "list", items: [
      "<b>HDFS</b>：主从结构。<b>NameNode（名称节点）</b>管理元数据（文件目录、块位置），<b>DataNode（数据节点）</b>存储实际数据块（默认 128 MB，3 副本）。一次写入多次读取。",
      "<b>MapReduce</b>：Map → Shuffle → Reduce；核心理念<b>“计算向数据靠拢”</b>而不是“数据向计算靠拢”，避免大量网络传输。",
      "<b>YARN</b>：资源调度（Hadoop 2.0 引入，同时增加 NameNode HA）。",
      "Hadoop 基于Java，但<b>不只支持Java</b>（Hadoop Streaming 支持 Python 等语言）；MapReduce 是 Google MapReduce 的开源实现。",
      "常用命令：<b>start-dfs.sh / stop-dfs.sh</b>（仅 HDFS），start-all.sh / stop-all.sh，hdfs dfs -ls、hdfs dfs -put。"
    ]},
    { type: "h", text: "2. HBase 架构（简答必背）" },
    { type: "table", head: ["组件", "作用"], rows: [
      ["客户端 Client", "集群访问入口；通过 RPC 与 HMaster、HRegionServer 通信；管理类操作找 HMaster，数据读写找 HRegionServer；维护 cache 加快访问"],
      ["ZooKeeper", "保证任何时刻只有一个 HMaster；存储所有 Region 的寻址入口；实时监控 RegionServer 上下线并通知 HMaster；存储表元数据"],
      ["HMaster", "管理表的增删改查；管理 RegionServer 负载均衡、调整 Region 分布；Region 分裂后分配新 Region；RegionServer 宕机后迁移其 Region"],
      ["HRegionServer", "维护 Region，处理读写请求，向 HDFS 读写数据；切分过大的 Region；客户端读写数据不需要 Master 参与"]
    ]},
    { type: "h", text: "3. HBase 数据模型" },
    { type: "list", items: [
      "逻辑：表 → <b>行键 RowKey</b>（按字典序排序）→ <b>列族 Column Family</b>（建表时必须定义）→ 列限定符 → <b>单元格 Cell</b>（带时间戳，多版本）。",
      "物理：表按 RowKey 范围<b>水平切分</b>为多个 <b>Region</b>（不是垂直分割），由 RegionServer 管理；Region 过大自动分裂。",
      "每个 Region 的每个列族对应一个 Store = <b>MemStore</b>（内存写缓冲）+ 多个 <b>HFile</b>（HDFS 上的存储文件）；写入先写 <b>WAL（HLog）</b> 再写 MemStore，MemStore 满了刷写成 HFile，HFile 多了做合并（Minor / Major Compaction）。",
      "读路径：BlockCache → MemStore → HFile（用布隆过滤器减少无效扫描）。",
      "特点：面向列、稀疏（空值不占空间）、多版本、单行强一致 / 单行事务；<b>不支持多表 join 和完整的多表事务</b>。"
    ]},
    { type: "h", text: "4. RowKey 设计与热点问题" },
    { type: "list", items: [
      "RowKey 按字典排序，<b>单调递增（时间戳、自增 ID）会让写入集中到一个 Region → 写热点</b>。",
      "解决：<b>加盐（salt）</b>——在 RowKey 前加随机 / 哈希前缀；<b>哈希</b>——用订单号哈希做前缀；<b>反转</b>——手机号、时间戳反转；配合<b>预分区</b>让数据均匀落在多个 Region。"
    ]},
    { type: "h", text: "5. 容量规划公式" },
    { type: "callout", kind: "must", title: "公式", items: [
      "Region 数 = 数据总量 ÷ 每个 Region 规划的数据量（8 ~ 10 GB）",
      "RegionServer 数 = Region 数 ÷ 每台 RegionServer 承载的 Region 数（建议不超过 60 ~ 100）",
      "刷写间隔 = MemStore 阈值 ÷ 单个 Region 的写入速率"
    ]},
    { type: "h", text: "6. Cassandra" },
    { type: "list", items: [
      "融合了 Amazon <b>Dynamo</b>（分布式、一致性哈希、副本、 hinted handoff）与 Google <b>Bigtable</b>（数据模型，HBase 也源于此）的优点，所以常说“集合了 Dynamo 和 HBase 的优点”。",
      "去中心化 P2P 架构，无主节点，节点通过 <b>Gossip</b> 协议通信，任何节点对等。",
      "<b>一致性哈希</b> + 虚拟节点划分数据，节点增减只影响相邻节点。",
      "<b>可调一致性</b>：写 W 个副本、读 R 个副本，W + R &gt; N 为强一致；<b>不需要写完全部 N 个副本才返回成功</b>。",
      "<b>暗示移交（Hinted Handoff）</b>：节点宕机时，协调者暂存其数据，恢复后再移交。",
      "存储引擎 LSM：MemTable → SSTable；查询语言 <b>CQL</b>，类似 SQL。",
      "适用：写多读少、日志 / 时序、海量数据、要求高可用；缺点：性能不太可预测、数据围绕查询建模导致冗余、依赖 JVM 垃圾回收。"
    ]},
    { type: "callout", kind: "must", title: "必背结论", items: [
      "HDFS 两类节点：<b>名称节点存元数据，数据节点存具体数据</b>。",
      "HBase 功能组件：<b>Client、ZooKeeper、HMaster、HRegionServer</b>（记住各自 3 ~ 5 条职责）。",
      "HBase 适合存海量稀疏数据，Region 按 RowKey 范围水平切分。"
    ]},
    { type: "callout", kind: "warn", title: "易错点", items: [
      "HBase <b>不能</b>实现多表查询和完整事务机制（选项说“可以实现事务、多表查询”是错的）。",
      "Cassandra “用户须在写完全部 N 个副本后再返回成功”是<b>错误</b>描述。",
      "Dynamo 多副本策略下节点增减只影响相邻节点，这是对的。"
    ]}
  ]
},
{
  id: 7, title: "文档数据库：MongoDB", en: "MongoDB",
  blocks: [
    { type: "p", text: "MongoDB 用 BSON 文档存数据，模式灵活，适合字段多变的业务。考试重点：BSON 数据类型、聚合管道、存储引擎、副本集与分片。" },
    { type: "h", text: "1. 基本概念" },
    { type: "list", items: [
      "层级：数据库 → 集合（Collection，相当于表）→ 文档（Document，相当于行）。",
      "<b>文档</b>是 JSON 风格的键值对，可以嵌套；同一集合中文档结构可以不同（模式灵活）。",
      "每个文档必须有 <b>_id</b>，默认是 <b>ObjectID</b>（12 字节：4 字节时间戳 + 3 字节设备 / 机器 ID + 2 字节进程 ID + 3 字节计数器）。",
      "数据以 <b>BSON（Binary JSON）</b> 二进制格式存储与传输，是 JSON 的改进，已成为开放标准。"
    ]},
    { type: "h", text: "2. BSON 常见数据类型（简答必背）" },
    { type: "table", head: ["类型", "说明"], rows: [
      ["ObjectID", "对象 ID，每个文档唯一，12 字节二进制"],
      ["String", "UTF-8 字符串，用双引号"],
      ["Boolean", "true / false，不加引号"],
      ["Integer", "整数，32 位（int）和 64 位（long）"],
      ["Double", "浮点数；需要 128 位精度时用 Decimal"],
      ["Arrays", "数组 / 列表"],
      ["Object", "嵌入文档，值是一个文档"],
      ["Null", "空值"],
      ["Date / Timestamp", "日期与时间戳"]
    ]},
    { type: "h", text: "3. 聚合管道（重点考代码题）" },
    { type: "list", items: [
      "<b>$match</b>：筛选，相当于 SQL 的 WHERE。",
      "<b>$unwind</b>：把数组字段拆成多个文档，每个数组元素一条。",
      "<b>$group</b>：按 _id 分组，_id 可以是复合键；算子有 $avg、$sum、$max、$min、$push。",
      "<b>$project</b>：选择字段；<b>$sort</b> 排序；<b>$limit / $skip</b> 分页。",
      "<b>顺序很重要</b>：先 $match 再 $unwind 再 $group，减少处理量。"
    ]},
    { type: "code", title: "查广东省各科目平均成绩", text: "db.stuscore.aggregate([\n  { $match: { province: \"guang dong\" } },\n  { $unwind: \"$subject\" },\n  { $group: {\n      _id: { province: \"$province\", sbjname: \"$subject.name\" },\n      per: { $avg: \"$subject.score\" }\n  } }\n])" },
    { type: "p", text: "要点：subject 是数组，必须先 $unwind 展开，否则 $avg 无法逐科计算；B 选项多了一层花括号且没有 $unwind；C 选项 match 的字段写反了；D 选项多了 english 限定。" },
    { type: "h", text: "4. 索引、存储引擎、副本集与分片" },
    { type: "list", items: [
      "索引类型：单键、复合、多键（数组）、地理、文本、哈希、TTL（过期）。",
      "存储引擎：<b>WiredTiger</b>（3.2 起默认，文档级并发、压缩）、<b>MMAPv1</b>（旧版）、<b>In-Memory</b>。<b>MyCat 是数据库中间件，不是 MongoDB 的存储引擎</b>。",
      "<b>副本集</b>：一个 Primary + 多个 Secondary（可加 Arbiter），自动选举，oplog 同步。",
      "<b>分片</b>：mongos 路由 + config server（元数据）+ shard；分片键建好后<b>不能修改</b>；数据以 <b>chunk（默认 64 MB）</b>为单位在分片间迁移，balancer 负责均衡。"
    ]},
    { type: "callout", kind: "must", title: "必背结论", items: [
      "MongoDB 是文档型数据库，默认存储引擎 WiredTiger。",
      "聚合三件套：$match（筛） → $unwind（拆数组） → $group（分组求平均）。"
    ]},
    { type: "callout", kind: "warn", title: "易错点", items: [
      "数组字段不 $unwind 就 $group，得到的是整个数组的统计而非每个元素的统计。",
      "字段引用要加 $（如 \"$subject.score\"），字符串常量不加 $。"
    ]}
  ]
},
{
  id: 8, title: "图数据库：Neo4j", en: "Neo4j",
  blocks: [
    { type: "p", text: "图数据库用节点、关系、属性描述高度连接的数据，擅长多跳关系查询。考试重点：图模型、Neo4j 特点、Cypher 变长路径与 count 的区别。" },
    { type: "h", text: "1. 图模型" },
    { type: "list", items: [
      "<b>节点（Node）</b>：带标签（Label）的实体，如 :Person、:Account。",
      "<b>关系（Relationship）</b>：有向、带类型，连接两个节点，如 [:TRANSFER]。",
      "<b>属性（Property）</b>：节点和关系都可以有 key-value 属性。"
    ]},
    { type: "h", text: "2. Neo4j 的特点" },
    { type: "list", items: [
      "基于 <b>Java</b> 开发的图数据库，支持嵌入式和服务器两种模式。",
      "<b>原生图存储</b>：节点和关系用固定大小记录存储，关系直接指向相邻节点，遍历关系不需要 join，多跳查询快。",
      "支持<b>严格的事务（ACID）和强一致性</b>。",
      "查询语言 <b>Cypher</b>，关键字大小写不敏感。",
      "主要是<b>单机部署</b>为主，<b>分布式部署能力弱</b>（所以“分布式部署能力强”不是它的特点）。"
    ]},
    { type: "h", text: "3. Cypher 基础" },
    { type: "list", items: [
      "模式：(a:Account)-[:TRANSFER]->(b:Account) 表示从 a 到 b 的一条关系。",
      "<b>MATCH … RETURN</b>：查询；<b>WHERE</b>：条件；<b>CREATE</b>：创建；<b>MERGE</b>：存在则匹配否则创建；<b>SET</b> 改属性；<b>DELETE</b> 删除。",
      "变长路径：<b>-[:TRANSFER*1..2]-></b> 表示 1 到 2 跳；<b>*</b> 表示任意长度。",
      "聚合函数：count()、collect()、sum() 等。"
    ]},
    { type: "h", text: "4. count(p) 与 count(DISTINCT b)" },
    { type: "list", items: [
      "MATCH p = (a)-[:TRANSFER*1..2]->(b) RETURN count(p)：统计的是<b>路径条数</b>，两个节点之间有 2 条平行关系就算 2 条路径。",
      "RETURN count(DISTINCT b)：统计的是<b>不同的终点节点数</b>，无论到达同一节点有多少条路径，只算一次。",
      "做题方法：先画图，再逐跳枚举路径，最后去重数节点。"
    ]},
    { type: "callout", kind: "must", title: "必背结论", items: [
      "不属于 Neo4j 特点的是“分布式部署能力强”。",
      "Cypher 关键字大小写不敏感。"
    ]},
    { type: "callout", kind: "warn", title: "易错点", items: [
      "变长路径默认会走回头路（可以重复访问节点），统计时要逐跳列出。",
      "count(p) 数路径、count(DISTINCT b) 数节点，两者不要混。"
    ]}
  ]
},
{
  id: 9, title: "NewSQL 数据库", en: "NewSQL",
  blocks: [
    { type: "p", text: "NewSQL 是对关系库和 NoSQL 的折中：既保留 SQL 和事务，又能像 NoSQL 一样横向扩展。本章多出现在综合题选型讨论中。" },
    { type: "h", text: "1. 定义与特点" },
    { type: "list", items: [
      "2011 年由分析机构 451 Group 提出，指<b>兼具关系型数据库的 ACID 事务能力和 NoSQL 的水平扩展能力</b>的新一代数据库。",
      "特点：支持 SQL；保证 ACID / 强一致事务；数据自动分片、多副本、可横向扩展；高可用（多数派协议 Paxos / Raft）；云原生部署。"
    ]},
    { type: "h", text: "2. 典型系统" },
    { type: "table", head: ["系统", "厂商 / 来源", "要点"], rows: [
      ["Spanner / F1", "Google", "全球分布式，TrueTime 时钟保证外部一致性"],
      ["CockroachDB", "Cockroach Labs", "Raft 协议，PostgreSQL 兼容"],
      ["TiDB", "PingCAP", "TiKV（Raft）+ PD 调度，MySQL 协议兼容"],
      ["OceanBase", "蚂蚁集团 / 阿里", "Paxos 多副本，金融级高可用"],
      ["VoltDB", "VoltDB", "内存、存储过程"]
    ]},
    { type: "h", text: "3. SQL / NoSQL / NewSQL 对比" },
    { type: "table", head: ["对比项", "关系型 SQL", "NoSQL", "NewSQL"], rows: [
      ["查询语言", "SQL", "各自 API / 查询语言", "SQL"],
      ["事务", "ACID", "弱 / 无事务，最终一致", "ACID"],
      ["扩展", "纵向为主", "横向扩展", "横向扩展"],
      ["模式", "固定 schema", "灵活", "固定 schema"],
      ["场景", "强一致业务", "海量、高并发", "既要扩展又要强一致"]
    ]},
    { type: "callout", kind: "must", title: "必背结论", items: [
      "NewSQL = SQL + ACID + 水平扩展，常用 Paxos / Raft 保证多副本一致性。"
    ]}
  ]
}
];
