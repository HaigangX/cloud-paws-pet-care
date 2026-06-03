"use client";

export default function BookingForm() {
  function handleSubmit(event) {
    event.preventDefault();
    alert("预约信息已提交，我们会尽快与您确认时段。");
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input type="text" name="name" placeholder="您的称呼" aria-label="您的称呼" />
      <input type="tel" name="phone" placeholder="联系电话" aria-label="联系电话" />
      <select name="pet" aria-label="宠物类型">
        <option value="">宠物类型</option>
        <option>小型犬</option>
        <option>中大型犬</option>
        <option>猫咪</option>
      </select>
      <select name="service" aria-label="服务项目">
        <option value="">服务项目</option>
        <option>基础洗护</option>
        <option>造型美容</option>
        <option>皮毛 SPA</option>
        <option>猫咪专场</option>
      </select>
      <button className="btn" type="submit">提交预约</button>
    </form>
  );
}
