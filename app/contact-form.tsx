"use client";

import { FormEvent, useState } from "react";

const initialState = {
  name: "",
  phone: "",
  email: "",
  role: "",
  message: ""
};

export function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  function updateField(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");

    const subject = encodeURIComponent(`Ung tuyen Phuc An Group - ${form.role || "Vi tri quan tam"}`);
    const body = encodeURIComponent(
      [
        `Ho va ten: ${form.name}`,
        `So dien thoai: ${form.phone}`,
        `Email: ${form.email}`,
        `Vi tri quan tam: ${form.role}`,
        "",
        form.message
      ].join("\n")
    );

    window.location.href = `mailto:info@phucangroup.net.vn?subject=${subject}&body=${body}`;
    window.setTimeout(() => setStatus("sent"), 500);
  }

  return (
    <form className="contact-form" onSubmit={submitForm}>
      <div className="field-grid">
        <label htmlFor="candidate-name">
          Họ và tên
          <input
            id="candidate-name"
            required
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="Nguyễn Văn A"
          />
        </label>
        <label htmlFor="candidate-phone">
          Số điện thoại
          <input
            id="candidate-phone"
            required
            value={form.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            placeholder="09xx xxx xxx"
          />
        </label>
      </div>
      <div className="field-grid">
        <label htmlFor="candidate-email">
          Email
          <input
            id="candidate-email"
            type="email"
            required
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            placeholder="email@example.com"
          />
        </label>
        <label htmlFor="candidate-role">
          Vị trí quan tâm
          <select
            id="candidate-role"
            required
            value={form.role}
            onChange={(event) => updateField("role", event.target.value)}
          >
            <option value="">Chọn vị trí</option>
            <option>Kỹ sư giám sát công trường</option>
            <option>Kỹ sư dự án HVAC/PCCC</option>
            <option>Kỹ sư thiết kế PCCC</option>
            <option>Trưởng bộ phận thi công M&E</option>
          </select>
        </label>
      </div>
      <label htmlFor="candidate-message">
        Lời nhắn
        <textarea
          id="candidate-message"
          required
          value={form.message}
          onChange={(event) => updateField("message", event.target.value)}
          placeholder="Tóm tắt kinh nghiệm, thời gian có thể phỏng vấn hoặc câu hỏi của bạn."
        />
      </label>
      <button className="primary-button full" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Đang mở email..." : status === "sent" ? "Email đã sẵn sàng" : "Gửi thông tin ứng tuyển"}
      </button>
      <p className="form-note">
        Form mẫu sẽ mở email trên máy của bạn để gửi về phòng tuyển dụng. Có thể thay bằng API hoặc Vercel Form sau khi chốt quy trình nhận CV.
      </p>
    </form>
  );
}
