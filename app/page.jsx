import BookingForm from "../components/BookingForm";

export default function Home() {
  return (
    <>
<header className="topbar">
    <nav className="nav" aria-label="主导航">
      <a className="brand" href="#">
        <span className="brand-mark" aria-hidden="true">爪</span>
        云朵爪爪宠物洗护
      </a>
      <div className="nav-links">
        <a href="#services">服务</a>
        <a href="#space">环境</a>
        <a href="#prices">价格</a>
        <a href="#team">美容师</a>
        <a href="#location">位置</a>
      </div>
      <a className="btn" href="#booking">预约到店</a>
    </nav>
  </header>

  <main>
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-copy">
          <span className="eyebrow">洗护 美容 SPA 寄养</span>
          <h1>把毛孩子洗得干净，也哄得安心</h1>
          <p>透明洗护区、独立烘干间和一宠一消毒流程，为猫猫狗狗提供低压力、可追踪的到店护理体验。</p>
          <div className="hero-actions">
            <a className="btn" href="#booking">立即预约</a>
            <a className="btn secondary" href="#prices">查看套餐</a>
          </div>
        </div>
      </div>
      <div className="hero-strip" aria-label="门店数据">
        <div className="strip-item">
          <strong>4.9/5</strong>
          <span>顾客护理评分</span>
        </div>
        <div className="strip-item">
          <strong>30min</strong>
          <span>基础护理最快完成</span>
        </div>
        <div className="strip-item">
          <strong>1宠1巾</strong>
          <span>用品独立清洁消毒</span>
        </div>
      </div>
    </section>

    <section id="services">
      <div className="container">
        <div className="section-head">
          <h2>从清洁到造型，一次打理完整状态</h2>
          <p>按宠物体型、毛量、皮肤状态和性格安排护理流程，减少等待和应激。</p>
        </div>
        <div className="services">
          <article className="service-card">
            <div className="icon" aria-hidden="true">泡</div>
            <h3>基础洗护</h3>
            <p>温和清洁、护毛素、吹干梳顺、耳眼清洁、脚底毛修剪。</p>
          </article>
          <article className="service-card">
            <div className="icon" aria-hidden="true">剪</div>
            <h3>造型美容</h3>
            <p>泰迪、比熊、雪纳瑞等常见犬种造型，支持按照片沟通修剪。</p>
          </article>
          <article className="service-card">
            <div className="icon" aria-hidden="true">护</div>
            <h3>皮毛护理</h3>
            <p>去浮毛、开结、滋养护理和季节性换毛管理，提升毛发蓬松度。</p>
          </article>
          <article className="service-card">
            <div className="icon" aria-hidden="true">猫</div>
            <h3>猫咪专场</h3>
            <p>预约制安静时段，低噪音设备，减少陌生环境带来的紧张感。</p>
          </article>
        </div>
      </div>
    </section>

    <section id="space">
      <div className="container split">
        <div className="photo-grid" aria-label="门店环境照片">
          <img src="/assets/images/pet-shop-reception.png" alt="高端宠物洗护店接待与零售区" />
          <img src="/assets/images/pet-shop-bathing-room.png" alt="玻璃分隔的宠物洗护湿区" />
          <img src="/assets/images/pet-shop-grooming-room.png" alt="独立烘干与美容造型区" />
        </div>
        <div>
          <div className="section-head">
            <h2>开放式护理区，过程看得见</h2>
            <p>家长可在休息区观察护理进度，也能收到护理前后照片和皮毛状态反馈。</p>
          </div>
          <div className="feature-list">
            <div className="feature">
              <b>1</b>
              <div>
                <strong>入店评估</strong>
                <span>记录皮肤、耳道、指甲、毛结和性格情况，护理前先沟通。</span>
              </div>
            </div>
            <div className="feature">
              <b>2</b>
              <div>
                <strong>分区洗护</strong>
                <span>猫犬分时段接待，湿区、吹干区、待接区保持独立清洁。</span>
              </div>
            </div>
            <div className="feature">
              <b>3</b>
              <div>
                <strong>护理反馈</strong>
                <span>完成后同步毛发、皮肤、耳眼和指甲状态，方便持续照护。</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="prices" className="pricing-wrap">
      <div className="container">
        <div className="section-head">
          <h2>常用套餐</h2>
          <p>实际价格会根据体型、毛量、打结程度调整，到店评估后确认。</p>
        </div>
        <div className="prices">
          <article className="price-card">
            <span className="badge">短毛优选</span>
            <h3>清爽洗护</h3>
            <p className="price">¥88 <small>起</small></p>
            <ul>
              <li>基础清洁洗吹</li>
              <li>耳眼清洁</li>
              <li>指甲修磨</li>
              <li>脚底毛修剪</li>
            </ul>
          </article>
          <article className="price-card featured">
            <span className="badge">预约最多</span>
            <h3>精致美容</h3>
            <p className="price">¥168 <small>起</small></p>
            <ul>
              <li>全套洗护流程</li>
              <li>犬种造型修剪</li>
              <li>局部开结梳理</li>
              <li>护理前后照片</li>
            </ul>
          </article>
          <article className="price-card">
            <span className="badge">换毛季</span>
            <h3>皮毛 SPA</h3>
            <p className="price">¥228 <small>起</small></p>
            <ul>
              <li>深层清洁护理</li>
              <li>滋养护毛流程</li>
              <li>去浮毛梳理</li>
              <li>皮肤状态反馈</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <section id="team">
      <div className="container">
        <div className="section-head">
          <h2>熟悉不同性格宠物的护理团队</h2>
          <p>美容师会根据宠物状态调整动作节奏，优先保证安全和舒适。</p>
        </div>
        <div className="team">
          <article className="groomer">
            <img src="https://images.unsplash.com/photo-1581888227599-779811939961?auto=format&fit=crop&w=800&q=80" alt="被护理的狗狗" />
            <div>
              <h3>小型犬造型</h3>
              <p>适合泰迪、比熊、博美等精细修剪需求。</p>
            </div>
          </article>
          <article className="groomer">
            <img src="https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=800&q=80" alt="猫咪护理" />
            <div>
              <h3>猫咪低压护理</h3>
              <p>控制等待时间和噪音刺激，护理过程更平稳。</p>
            </div>
          </article>
          <article className="groomer">
            <img src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=800&q=80" alt="户外的狗狗" />
            <div>
              <h3>大型犬洗护</h3>
              <p>专用浴缸和大功率烘干设备，应对厚毛和运动犬。</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section id="location" className="location-wrap">
      <div className="container location-grid">
        <div className="cute-map" aria-label="云朵爪爪宠物洗护店位置地图">
          <img src="/assets/images/pet-shop-location-map-cute.png" alt="可爱风宠物店地图，标记云朵爪爪宠物洗护位于上海市宜川路街道陕西北路 1620 号" />
          <div className="shop-card">
            <strong>云朵爪爪宠物洗护</strong>
            <span>上海市宜川路街道陕西北路 1620 号</span>
          </div>
        </div>
        <div className="location-info">
          <div className="section-head">
            <h2>门店就在陕西北路 1620 号</h2>
            <p>靠近华生大厦、千路公寓和长寿公园，按你发来的地图标记位置到店即可。</p>
          </div>
          <div className="visit-list">
            <div className="visit-item">
              <b>址</b>
              <div>
                <strong>上海市宜川路街道陕西北路 1620 号</strong>
                <span>导航搜索“陕西北路 1620 号”，到店后看云朵爪爪门头。</span>
              </div>
            </div>
            <div className="visit-item">
              <b>时</b>
              <div>
                <strong>营业时间 10:00-20:00</strong>
                <span>猫咪护理建议提前预约安静时段。</span>
              </div>
            </div>
            <div className="visit-item">
              <b>停</b>
              <div>
                <strong>到店前可先联系确认路况</strong>
                <span>附近以社区道路为主，建议预留接送时间。</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="booking" className="booking">
      <div className="container">
        <div className="booking-panel">
          <div>
            <h2>预约前告诉我们宠物状态</h2>
            <p>留下联系方式、宠物类型和服务需求，门店会确认可预约时段。营业时间 10:00-20:00，地址：上海市宜川路街道陕西北路 1620 号。</p>
          </div>
                    <BookingForm />
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div className="footer-inner">
      <span>© 2026 云朵爪爪宠物洗护店</span>
      <span>上海市宜川路街道陕西北路 1620 号 · 电话：021-8866-7788</span>
    </div>
  </footer>
    </>
  );
}
