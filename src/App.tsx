import React, { useState } from "react";
import {
  Menu,
  X,
  CheckCircle2,
  ChevronRight,
  Activity,
  BatteryMedium,
  CalendarX,
  UserSquare2,
  AlertCircle,
  Stethoscope,
  BrainCircuit,
  Target,
  Clock,
  TrendingDown,
  ShieldCheck,
  Zap,
  ArrowRight,
} from "lucide-react";
import { motion } from "motion/react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <span className="font-heading font-bold text-3xl tracking-tight text-belion-navy">
              BELION
            </span>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a
              href="#giai-phap"
              className="text-belion-slate hover:text-belion-teal font-medium transition-colors"
            >
              Giải pháp
            </a>
            <a
              href="#hanh-trinh"
              className="text-belion-slate hover:text-belion-teal font-medium transition-colors"
            >
              Hành trình
            </a>
            <a
              href="#ket-qua"
              className="text-belion-slate hover:text-belion-teal font-medium transition-colors"
            >
              Kết quả
            </a>
          </nav>
          <div className="hidden md:flex items-center">
            <a
              href="#dang-ky"
              className="bg-belion-teal hover:bg-belion-navy text-white px-6 py-2.5 rounded-full font-medium transition-colors duration-300"
            >
              Đăng ký tư vấn
            </a>
          </div>
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-belion-navy"
            >
              {isOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-6 space-y-2">
          <a
            href="#giai-phap"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 text-belion-slate font-medium"
          >
            Giải pháp
          </a>
          <a
            href="#hanh-trinh"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 text-belion-slate font-medium"
          >
            Hành trình
          </a>
          <a
            href="#ket-qua"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2 text-belion-slate font-medium"
          >
            Kết quả
          </a>
          <a
            href="#dang-ky"
            onClick={() => setIsOpen(false)}
            className="block mt-4 text-center bg-belion-teal text-white px-6 py-2.5 rounded-full font-medium"
          >
            Đăng ký tư vấn
          </a>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="relative pt-12 pb-20 lg:pt-24 lg:pb-32 overflow-hidden bg-belion-aqua">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center space-x-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-belion-teal/20">
              <span className="flex h-2 w-2 rounded-full bg-belion-teal"></span>
              <span className="text-sm font-semibold text-belion-teal uppercase tracking-wider">
                Thử Thách BeLion 30 Ngày
              </span>
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-belion-navy">
              Lấy Lại <span className="text-belion-teal">Phong Độ</span> Lãnh
              Đạo
            </h1>
            <p className="font-subheading text-lg sm:text-xl text-belion-slate mb-8 leading-relaxed">
              Một hành trình cá nhân hóa chuẩn y khoa dành cho người bận rộn:
              Bác sĩ đồng hành, AI Health Coach theo sát mỗi ngày, giúp bạn kiểm
              soát cân nặng, năng lượng và sức khỏe mà không phải tự mò mẫm.
            </p>

            <div className="bg-white/40 p-4 rounded-xl border border-white/60 mb-8 inline-block">
              <p className="font-medium text-belion-navy flex items-center">
                <CheckCircle2 className="w-5 h-5 text-belion-midteal mr-2 flex-shrink-0" />
                Không cần thử-sai. Không cần cực đoan. Không bỏ mặc sức khỏe vì
                lịch bận.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#dang-ky"
                className="inline-flex justify-center items-center px-8 py-4 text-base font-semibold text-white bg-belion-teal hover:bg-belion-navy rounded-full transition-all duration-300 shadow-lg shadow-belion-teal/30"
              >
                ĐĂNG KÝ TƯ VẤN 1:1 NGAY
              </a>
              <a
                href="#giai-phap"
                className="inline-flex justify-center items-center px-8 py-4 text-base font-medium text-belion-navy bg-transparent border border-belion-navy/20 hover:bg-white hover:border-white rounded-full transition-all duration-300"
              >
                Xem cách BeLion đồng hành
              </a>
            </div>

            <p className="mt-6 text-sm text-belion-slate flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-1.5 flex-shrink-0"></span>
              Giai đoạn Beta giới hạn: 40/100 suất đã có chỗ.
              <br />
              Phù hợp cho CEO, founder, quản lý cấp cao và người có lịch trình
              dày đặc.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] sm:aspect-square lg:aspect-[4/5] rounded-3xl overflow-hidden relative shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1200"
                alt="Confident CEO"
                className="object-cover w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-belion-navy/80 to-transparent"></div>

              {/* Floating UI Elements */}
              <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-3">
                <div className="bg-white/90 backdrop-blur rounded-2xl p-4 shadow-lg flex items-center justify-between transform -rotate-1 origin-bottom-left">
                  <div className="flex items-center gap-3">
                    <div className="bg-belion-mint/30 p-2 rounded-xl">
                      <TrendingDown className="w-6 h-6 text-belion-teal" />
                    </div>
                    <div>
                      <p className="text-xs text-belion-slate font-medium uppercase tracking-wider">
                        Xu hướng cân nặng
                      </p>
                      <p className="font-heading font-bold text-lg text-belion-navy">
                        -2.4 kg{" "}
                        <span className="text-xs font-normal text-belion-slate">
                          / 30 ngày
                        </span>
                      </p>
                    </div>
                  </div>
                  <Target className="w-5 h-5 text-belion-midteal opacity-50" />
                </div>

                <div className="bg-white/90 backdrop-blur rounded-2xl p-4 shadow-lg flex items-center justify-between transform rotate-1 origin-bottom-right delay-100">
                  <div className="flex items-center gap-3">
                    <div className="bg-orange-100 p-2 rounded-xl">
                      <Zap className="w-6 h-6 text-orange-500" />
                    </div>
                    <div>
                      <p className="text-xs text-belion-slate font-medium uppercase tracking-wider">
                        Năng lượng trung bình
                      </p>
                      <p className="font-heading font-bold text-lg text-belion-navy">
                        82%{" "}
                        <span className="text-xs font-normal text-belion-slate">
                          Ổn định
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className={`w-1.5 h-6 rounded-full ${i > 4 ? "bg-gray-200" : "bg-orange-400"}`}
                      ></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Problems() {
  const painPoints = [
    {
      icon: <Activity className="w-6 h-6 text-belion-teal" />,
      title: "Vóc dáng xuống phong độ",
      desc: "Cân nặng tăng dần, bụng tích mỡ, quần áo công sở không còn vừa vặn như trước.",
    },
    {
      icon: <BatteryMedium className="w-6 h-6 text-orange-500" />,
      title: "Năng lượng thiếu ổn định",
      desc: "Buổi sáng khó tỉnh táo, buổi chiều dễ đuối, cuối ngày gần như cạn pin.",
    },
    {
      icon: <CalendarX className="w-6 h-6 text-red-500" />,
      title: "Lịch trình phá vỡ kế hoạch",
      desc: "Đã từng thử ăn kiêng, tập luyện, detox, nhưng không duy trì được vì lịch làm việc quá dày.",
    },
    {
      icon: <UserSquare2 className="w-6 h-6 text-blue-500" />,
      title: "Hình ảnh cá nhân bị ảnh hưởng",
      desc: "Bạn vẫn có năng lực, vị thế, nhưng ngoại hình và thần thái không phản ánh đúng phong độ bên trong.",
    },
    {
      icon: <AlertCircle className="w-6 h-6 text-purple-500" />,
      title: "Không có thời gian thử-sai",
      desc: "Một CEO không thể mất hàng tháng thử hết phương pháp này đến phương pháp khác.",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-belion-navy mb-6">
            Khi bạn đang điều hành mọi thứ, cơ thể lại bị bỏ quên
          </h2>
          <p className="text-belion-slate text-lg leading-relaxed">
            Lịch họp kín ngày. Những chuyến công tác liên tục. Bữa ăn thất
            thường. Cà phê thay cho năng lượng. Áp lực quyết định thay cho giấc
            ngủ sâu.
            <br />
            <br />
            Bạn vẫn đang vận hành doanh nghiệp, đội nhóm, gia đình và các mối
            quan hệ quan trọng.{" "}
            <strong className="text-belion-navy font-semibold">
              Nhưng có thể chính cơ thể bạn đang âm thầm trả giá.
            </strong>
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {painPoints.map((point, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1 }}
              key={idx}
              className="bg-gray-50 rounded-2xl p-8 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100"
            >
              <div className="bg-white w-14 h-14 rounded-2xl shadow-sm flex items-center justify-center mb-6">
                {point.icon}
              </div>
              <h3 className="font-heading font-semibold text-xl text-belion-navy mb-3">
                {point.title}
              </h3>
              <p className="text-belion-slate leading-relaxed">{point.desc}</p>
            </motion.div>
          ))}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: painPoints.length * 0.1 }}
            className="bg-belion-navy rounded-2xl p-8 flex flex-col justify-center text-center lg:col-span-1 md:col-span-2 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full border-4 border-white/10"></div>
            <h3 className="font-heading font-bold text-2xl text-white relative z-10 leading-tight">
              Lịch bận không nên là lý do để bỏ mặc sức khỏe.
            </h3>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Solution() {
  return (
    <section
      id="giai-phap"
      className="py-24 bg-belion-navy text-white relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
        <div className="absolute w-[800px] h-[800px] bg-belion-teal rounded-full blur-3xl -top-96 -right-96"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-3xl mb-16"
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold mb-6">
            BeLion – Giải pháp giữ phong độ cho người không có thời gian tự mò
            mẫm
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            BeLion không phải một đợt giảm cân ngắn hạn, càng không phải một
            lịch tập cứng nhắc khó duy trì. BeLion là gói đồng hành 30 ngày giúp
            người bận rộn lấy lại vóc dáng, năng lượng và khả năng kiểm soát sức
            khỏe bằng một hành trình cá nhân hóa chuẩn y khoa.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            className="bg-white/10 hover:bg-white/15 transition-colors backdrop-blur-md rounded-3xl p-8 border border-white/10 flex flex-col h-full"
          >
            <div className="text-belion-mint mb-6">
              <Stethoscope className="w-12 h-12" strokeWidth={1.5} />
            </div>
            <div className="text-sm font-semibold text-belion-mint mb-2 tracking-widest uppercase">
              Giá trị cốt lõi 01
            </div>
            <h3 className="font-heading text-2xl font-bold mb-4">
              Bác sĩ đồng hành
            </h3>
            <p className="text-gray-300 mb-6 text-sm leading-relaxed flex-grow">
              Phác đồ được xây dựng dựa trên tình trạng sức khỏe, mục tiêu và
              nhịp sống thực tế. Thay vì tự đoán cơ thể cần gì, bạn có chuyên
              gia giúp xác định hướng đi an toàn, khoa học.
            </p>
            <div className="pt-4 border-t border-white/20">
              <p className="text-sm">
                <strong className="text-white">Vai trò:</strong> đánh giá sức
                khỏe, định hướng mục tiêu, kiểm soát rủi ro, tư vấn điều chỉnh
                khi cần.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.1 }}
            className="bg-white/10 hover:bg-white/15 transition-colors backdrop-blur-md rounded-3xl p-8 border border-white/10 flex flex-col h-full"
          >
            <div className="text-belion-mint mb-6">
              <BrainCircuit className="w-12 h-12" strokeWidth={1.5} />
            </div>
            <div className="text-sm font-semibold text-belion-mint mb-2 tracking-widest uppercase">
              Giá trị cốt lõi 02
            </div>
            <h3 className="font-heading text-2xl font-bold mb-4">
              AI Health Coach
            </h3>
            <p className="text-gray-300 mb-6 text-sm leading-relaxed flex-grow">
              Giúp bạn duy trì kỷ luật trong đời sống thật: nhắc lịch, ghi nhận
              bữa ăn, theo dõi vận động, phản hồi tiến độ và đưa ra gợi ý thực
              tế theo từng ngày.
            </p>
            <div className="pt-4 border-t border-white/20">
              <p className="text-sm">
                <strong className="text-white">Vai trò:</strong> theo sát 24/7,
                giảm phụ thuộc vào ý chí nhất thời, giúp bạn không bị "trôi"
                khỏi kế hoạch.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.2 }}
            className="bg-white/10 hover:bg-white/15 transition-colors backdrop-blur-md rounded-3xl p-8 border border-white/10 flex flex-col h-full"
          >
            <div className="text-belion-mint mb-6">
              <Target className="w-12 h-12" strokeWidth={1.5} />
            </div>
            <div className="text-sm font-semibold text-belion-mint mb-2 tracking-widest uppercase">
              Giá trị cốt lõi 03
            </div>
            <h3 className="font-heading text-2xl font-bold mb-4">
              Kỷ luật bản thân
            </h3>
            <p className="text-gray-300 mb-6 text-sm leading-relaxed flex-grow">
              BeLion không thay bạn nỗ lực. BeLion tạo ra một hệ thống đủ sát,
              đủ rõ và đủ linh hoạt để bạn duy trì kỷ luật mà không cảm thấy bị
              ép vào khuôn mẫu cực đoan.
            </p>
            <div className="pt-4 border-t border-white/20">
              <p className="text-sm">
                <strong className="text-white">Vai trò:</strong> biến mục tiêu
                sức khỏe thành hành động nhỏ, đều, đo được và duy trì được.
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mt-16 text-center"
        >
          <p className="text-2xl font-heading font-medium italic text-belion-mint">
            "Giữ phong độ không thể dựa vào may rủi hay hứng khởi nhất thời."
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function WhyFit() {
  const points = [
    {
      title: "Phù hợp nhịp sống bận rộn",
      desc: "Không yêu cầu bạn đảo lộn toàn bộ lịch làm việc. BeLion điều chỉnh theo thời gian, thói quen ăn uống, mức vận động và nhịp sinh hoạt hiện tại.",
    },
    {
      title: "Cá nhân hóa theo mục tiêu",
      desc: "Không dùng một công thức chung. Mỗi người có nền sức khỏe, áp lực công việc, lịch sinh hoạt và mục tiêu khác nhau.",
    },
    {
      title: "Đồng hành liên tục",
      desc: "Bác sĩ và AI Health Coach giúp bạn có người theo dõi, nhắc nhở, điều chỉnh và giữ nhịp trong suốt hành trình.",
    },
    {
      title: "Hiệu quả thực tế",
      desc: "Không chỉ là giảm vài kg. Mục tiêu là lấy lại sự nhẹ người, tỉnh táo, kiểm soát và phong thái tự tin trong công việc lẫn cuộc sống.",
    },
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-5"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-belion-navy mb-6">
              Thiết kế cho lịch trình thật, không phải một cuộc sống lý tưởng
            </h2>
            <div className="bg-white p-6 rounded-2xl shadow-sm border-l-4 border-belion-teal italic mt-8">
              "Sức khỏe và hình ảnh cá nhân cần một chiến lược, không phải một
              đợt cố gắng ngắn hạn."
            </div>
          </motion.div>
          <div className="lg:col-span-7">
            <div className="grid sm:grid-cols-2 gap-6">
              {points.map((pt, i) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.1 }}
                  key={i}
                  className="bg-white p-8 rounded-2xl shadow-sm"
                >
                  <div className="w-10 h-10 rounded-full bg-belion-aqua flex items-center justify-center text-belion-teal font-bold mb-4 font-heading">
                    {i + 1}
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-belion-navy mb-3">
                    {pt.title}
                  </h3>
                  <p className="text-sm text-belion-slate leading-relaxed">
                    {pt.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Journey() {
  const steps = [
    {
      time: "Ngày 1–3",
      title: "Đánh giá & xác định mục tiêu",
      desc: "Chia sẻ tình trạng hiện tại, mục tiêu vóc dáng, lịch trình, thói quen ăn uống, giấc ngủ.",
      result: "Bức tranh rõ ràng về điểm xuất phát.",
    },
    {
      time: "Ngày 4–7",
      title: "Thiết kế kế hoạch cá nhân hóa",
      desc: "Bác sĩ xây dựng định hướng phù hợp. AI Health Coach bắt đầu theo dõi thói quen hằng ngày.",
      result: "Lộ trình rõ, không phải tự mò mẫm.",
    },
    {
      time: "Tuần 2",
      title: "Vào nhịp kỷ luật",
      desc: "Bắt đầu thực hiện các điều chỉnh nhỏ nhưng đều: ăn uống, vận động, giấc ngủ, báo cáo tiến độ.",
      result: "Cơ thể nhẹ hơn, cảm giác kiểm soát.",
    },
    {
      time: "Tuần 3",
      title: "Tối ưu theo phản hồi thực tế",
      desc: "Dữ liệu từ AI Coach và phản hồi của bạn được dùng để điều chỉnh kế hoạch. Không cứng nhắc, cực đoan.",
      result: "Duy trì được trong lịch trình thật.",
    },
    {
      time: "Tuần 4",
      title: "Củng cố phong độ",
      desc: "Bước vào giai đoạn ổn định: vóc dáng, năng lượng, thói quen và cảm giác chủ động với sức khỏe.",
      result: "Nền tảng vững chắc để tiếp tục duy trì.",
    },
  ];

  return (
    <section id="hanh-trinh" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-belion-navy">
            30 ngày để thiết lập lại phong độ
          </h2>
        </motion.div>

        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">
          {steps.map((step, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              key={idx}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white border-4 border-belion-aqua text-belion-teal shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                <div className="w-2.5 h-2.5 bg-belion-teal rounded-full"></div>
              </div>

              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-gray-50 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="text-sm font-semibold text-belion-midteal mb-1 uppercase tracking-wider">
                  {step.time}
                </div>
                <h3 className="font-heading font-bold text-xl text-belion-navy mb-2">
                  {step.title}
                </h3>
                <p className="text-belion-slate text-sm mb-4 leading-relaxed">
                  {step.desc}
                </p>
                <div className="bg-belion-aqua/50 p-3 rounded-xl border border-belion-teal/10">
                  <p className="text-sm text-belion-navy font-medium">
                    <span className="text-belion-teal">Kết quả:</span>{" "}
                    {step.result}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Results() {
  const benefits = [
    {
      title: "Vóc dáng gọn hơn",
      desc: "Hướng đến giảm cân an toàn, cải thiện vòng bụng, giúp cơ thể nhẹ nhàng.",
    },
    {
      title: "Năng lượng ổn định hơn",
      desc: "Giảm cảm giác uể oải, hỗ trợ ngủ tốt hơn, làm việc tỉnh táo hơn trong ngày dài.",
    },
    {
      title: "Thần thái lãnh đạo",
      desc: "Khi cơ thể nhẹ, tinh thần ổn, phong thái tự tin cũng quay lại.",
    },
    {
      title: "Kiểm soát chủ động",
      desc: "Hiểu rõ về cơ thể, thói quen và những yếu tố đang ảnh hưởng đến sức khỏe.",
    },
    {
      title: "Kỷ luật cá nhân bền hơn",
      desc: "Dựa vào hệ thống theo dõi và nhắc nhở liên tục, không dựa quyết tâm ngắn hạn.",
    },
  ];

  return (
    <section id="ket-qua" className="py-24 bg-belion-aqua">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-belion-navy mb-6">
            Không chỉ giảm cân.
            <br />
            Đó là lấy lại quyền kiểm soát cơ thể.
          </h2>
          <p className="text-belion-slate text-lg">
            Giữ phong độ trong đời sống thật, không phải chỉ trong một giai đoạn
            quyết tâm ngắn ngủi.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
          {benefits.map((b, i) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1 }}
              key={i}
              className="bg-white rounded-3xl p-8 hover:-translate-y-1 transition-transform duration-300 shadow-sm"
            >
              <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                <CheckCircle2 className="w-6 h-6 text-belion-teal" />
              </div>
              <h3 className="font-heading font-semibold text-xl text-belion-navy mb-3">
                {b.title}
              </h3>
              <p className="text-belion-slate">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Comparison() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-belion-navy mb-4">
            Một hệ thống đồng hành,
            <br />
            không phải lời khuyên chung chung
          </h2>
          <p className="text-belion-slate text-lg">
            Khi bạn bận điều hành công việc, BeLion giúp bạn không bỏ quên cơ
            thể mình.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="bg-gray-50 rounded-3xl overflow-hidden shadow-sm"
        >
          <div className="grid grid-cols-2 text-center border-b border-gray-200 bg-white">
            <div className="p-6 font-heading font-bold text-lg text-gray-500">
              Tự làm một mình
            </div>
            <div className="p-6 font-heading font-bold text-xl text-belion-teal bg-belion-aqua/30">
              BeLion đồng hành
            </div>
          </div>

          <div className="grid grid-cols-2 text-center border-b border-gray-200">
            <div className="p-6 text-gray-600 border-r border-gray-200">
              Tự tìm phương pháp trên mạng
            </div>
            <div className="p-6 font-medium text-belion-navy bg-belion-aqua/10 flex items-center justify-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-belion-teal" /> Có định
              hướng cá nhân hóa
            </div>
          </div>
          <div className="grid grid-cols-2 text-center border-b border-gray-200">
            <div className="p-6 text-gray-600 border-r border-gray-200">
              Dễ bỏ cuộc khi lịch bận
            </div>
            <div className="p-6 font-medium text-belion-navy bg-belion-aqua/10 flex items-center justify-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-belion-teal" /> Có AI Health
              Coach nhắc sát
            </div>
          </div>
          <div className="grid grid-cols-2 text-center border-b border-gray-200">
            <div className="p-6 text-gray-600 border-r border-gray-200">
              Không biết điều chỉnh khi chững lại
            </div>
            <div className="p-6 font-medium text-belion-navy bg-belion-aqua/10 flex items-center justify-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-belion-teal" /> Có dữ liệu
              và bác sĩ hỗ trợ
            </div>
          </div>
          <div className="grid grid-cols-2 text-center border-b border-gray-200">
            <div className="p-6 text-gray-600 border-r border-gray-200">
              Dựa vào ý chí nhất thời
            </div>
            <div className="p-6 font-medium text-belion-navy bg-belion-aqua/10 flex items-center justify-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-belion-teal" /> Xây dựng kỷ
              luật bằng hệ thống
            </div>
          </div>
          <div className="grid grid-cols-2 text-center">
            <div className="p-6 text-gray-600 border-r border-gray-200">
              Thử-sai mất thời gian
            </div>
            <div className="p-6 font-medium text-belion-navy bg-belion-aqua/10 flex items-center justify-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-belion-teal" /> Đi theo lộ
              trình rõ ràng
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function BetaBanner() {
  return (
    <section className="bg-belion-navy py-16 border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <div className="text-belion-mint font-semibold uppercase tracking-wider text-sm mb-4">
              Giai đoạn thử nghiệm giới hạn
            </div>
            <h2 className="font-heading text-3xl font-bold text-white mb-4">
              Dành cho những người tiên phong muốn lấy lại phong độ khoa học
            </h2>
            <p className="text-gray-400 leading-relaxed mb-6">
              BeLion mở giai đoạn Beta giới hạn cho CFO, CEO, Founder và người
              bận rộn. Đây không phải một giải pháp “truyền cảm hứng nhất thời”,
              mà là hệ thống đủ thực tế đi cùng lịch trình áp lực cao.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur text-center relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-belion-teal rounded-full blur-3xl opacity-50"></div>
            <div className="font-heading text-5xl font-bold text-white mb-2 relative z-10">
              40<span className="text-2xl text-gray-400">/100</span>
            </div>
            <p className="text-xl font-medium text-belion-mint mb-4 relative z-10">
              suất đã có chỗ
            </p>
            <p className="text-sm text-gray-400 relative z-10">
              Ưu tiên người đăng ký sớm để được tư vấn chuyên sâu và đánh giá
              mức độ phù hợp.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-gray-100"
        >
          <div className="px-8 py-12 md:p-16">
            <div className="text-center mb-12">
              <h2 className="font-heading text-3xl md:text-5xl font-bold text-belion-navy mb-4">
                BeLion Challenge 30 Ngày
              </h2>
              <p className="text-belion-slate text-lg max-w-2xl mx-auto">
                Gói đồng hành cá nhân hóa giúp bạn lấy lại phong độ sức khỏe,
                vóc dáng và năng lượng trong 30 ngày.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="font-heading font-semibold text-lg text-belion-navy mb-6">
                  Hành trình 30 ngày bao gồm:
                </h3>
                <ul className="space-y-4">
                  {[
                    "Tư vấn định hướng ban đầu",
                    "Lộ trình cá nhân hóa 30 ngày",
                    "AI Health Coach đồng hành 24/7",
                    "Theo dõi và điều chỉnh liên tục",
                    "Cơ chế kỷ luật & ghi nhận nỗ lực",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle2 className="w-6 h-6 text-belion-teal mr-3 flex-shrink-0" />
                      <span className="text-belion-slate">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-belion-aqua/30 rounded-3xl p-8 flex flex-col justify-center text-center">
                <div className="text-sm font-semibold text-belion-slate uppercase tracking-wider mb-2">
                  Giá tham khảo
                </div>
                <div className="font-heading text-4xl md:text-5xl font-bold text-belion-navy mb-2">
                  3.000.000<span className="text-2xl">đ</span>
                </div>
                <div className="text-belion-slate mb-8">/ 30 ngày</div>
                <p className="text-xs text-gray-500 italic mb-6">
                  Chưa bao gồm chi phí khám, xét nghiệm y tế phát sinh (nếu có).
                </p>
                <a
                  href="#dang-ky"
                  className="w-full inline-flex justify-center flex-col items-center px-6 py-4 text-white bg-belion-navy hover:bg-belion-teal rounded-2xl transition-colors font-semibold"
                >
                  ĐĂNG KÝ TƯ VẤN NGAY
                </a>
              </div>
            </div>

            <div className="mt-12 p-4 bg-gray-50 rounded-xl text-center">
              <p className="text-xs text-gray-500 leading-relaxed max-w-3xl mx-auto">
                *Lưu ý: BeLion là gói đồng hành sức khỏe cá nhân hóa, không phải
                sản phẩm thuốc, không bán liệu trình giảm cân cấp tốc và không
                khuyến khích phương pháp cực đoan.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section id="dang-ky" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-belion-navy rounded-[3rem] p-8 md:p-16 shadow-2xl relative overflow-hidden">
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-belion-teal/20 rounded-full blur-3xl -mt-48 -mr-48 pointer-events-none"></div>

          <div className="grid lg:grid-cols-2 gap-16 relative z-10">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="flex flex-col justify-center text-white"
            >
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6">
                Sẵn sàng lấy lại
                <br />
                phong độ lãnh đạo?
              </h2>
              <p className="text-gray-300 text-lg mb-8">
                Đăng ký tư vấn để biết BeLion có phù hợp với lịch trình, mục
                tiêu và tình trạng sức khỏe hiện tại của bạn hay không.
              </p>
              <div className="bg-white/10 backdrop-blur border border-white/20 p-6 rounded-2xl">
                <p className="font-medium text-belion-mint flex items-center">
                  <CheckCircle2 className="w-5 h-5 mr-3" />
                  Tư vấn ban đầu miễn phí cho giai đoạn Beta giới hạn.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.2 }}
            >
              <form
                className="bg-white rounded-3xl p-8 shadow-xl"
                onSubmit={(e) => e.preventDefault()}
              >
                <h3 className="font-heading text-2xl font-bold text-belion-navy mb-6">
                  Thông tin đăng ký
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Họ và tên *
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-belion-teal focus:border-transparent outline-none transition-all"
                      placeholder="Nhập họ và tên..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Số điện thoại *
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-belion-teal focus:border-transparent outline-none transition-all"
                      placeholder="Nhập số điện thoại..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-belion-teal focus:border-transparent outline-none transition-all"
                      placeholder="Nhập email..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Vị trí hiện tại
                    </label>
                    <select className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-belion-teal outline-none bg-transparent">
                      <option>CEO / Founder</option>
                      <option>Quản lý cấp cao</option>
                      <option>Chủ doanh nghiệp</option>
                      <option>Khác</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-belion-teal hover:bg-belion-navy text-white font-semibold py-4 rounded-xl mt-6 transition-colors shadow-lg shadow-belion-teal/30 flex items-center justify-center"
                  >
                    ĐĂNG KÝ TƯ VẤN 1:1 <ArrowRight className="w-5 h-5 ml-2" />
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12">
          <div>
            <span className="font-heading font-bold text-3xl tracking-tight text-belion-navy block mb-2">
              BELION
            </span>
            <p className="text-belion-teal font-semibold mb-4">
              Health-Tech Giảm Cân Y Khoa
            </p>
            <p className="text-sm text-belion-slate">
              Công nghệ dẫn lối – Sức khỏe bền vững
            </p>
          </div>
          <div>
            <h4 className="font-heading font-semibold text-belion-navy mb-4">
              Liên hệ
            </h4>
            <ul className="space-y-2 text-sm text-belion-slate">
              <li>Hotline: 0900 000 000</li>
              <li>Email: hello@belion.vn</li>
              <li>Website: belion.vn</li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-semibold text-belion-navy mb-4">
              Cam kết của chúng tôi
            </h4>
            <ul className="space-y-2 text-sm text-belion-slate">
              <li className="flex items-center">
                <CheckCircle2 className="w-4 h-4 text-belion-teal mr-2" /> Bảo
                mật thông tin cá nhân
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="w-4 h-4 text-belion-teal mr-2" /> Tư
                vấn dựa trên dữ liệu
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="w-4 h-4 text-belion-teal mr-2" /> Không
                giảm cân cực đoan
              </li>
              <li className="flex items-center">
                <CheckCircle2 className="w-4 h-4 text-belion-teal mr-2" /> Đồng
                hành theo mục tiêu thực tế
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-200 mt-12 pt-8 text-center text-sm text-gray-500 flex flex-col md:flex-row justify-between items-center">
          <p>© 2026 Belion. All rights reserved.</p>
          <div className="mt-4 md:mt-0 space-x-4">
            <a href="#" className="hover:text-belion-teal">
              Chính sách bảo mật
            </a>
            <a href="#" className="hover:text-belion-teal">
              Điều khoản dịch vụ
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="font-sans text-belion-navy min-h-screen bg-white scroll-smooth selection:bg-belion-teal/20 selection:text-belion-navy">
      <Navbar />
      <main>
        <Hero />
        <Problems />
        <Solution />
        <WhyFit />
        <Journey />
        <Results />
        <Comparison />
        <BetaBanner />
        <Pricing />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
