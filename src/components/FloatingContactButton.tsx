import React from 'react';
import { MessageSquare, Mail, Phone } from 'lucide-react';

const FloatingContactButton = () => {
  const handleWhatsApp = () => {
    window.open('https://wa.me/94759320907?text=Hello%2C%20I%27m%20interested%20in%20your%20container%20solutions', '_blank');
  };

  const handleEmail = () => {
    window.location.href = 'mailto:hello@outofthebox.site';
  };

  const handlePhone = () => {
    window.location.href = 'tel:+94759320907';
  };

  const contactButtons = [
    { icon: MessageSquare, action: handleWhatsApp, label: 'WhatsApp', bgColor: 'bg-green-500', hoverBg: 'hover:bg-green-600' },
    { icon: Mail, action: handleEmail, label: 'Email', bgColor: 'bg-blue-500', hoverBg: 'hover:bg-blue-600' },
    { icon: Phone, action: handlePhone, label: 'Phone', bgColor: 'bg-purple-500', hoverBg: 'hover:bg-purple-600' },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {contactButtons.map((button, index) => {
        const Icon = button.icon;
        return (
          <button
            key={button.label}
            onClick={button.action}
            className={`w-14 h-14 ${button.bgColor} ${button.hoverBg} text-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-200 flex items-center justify-center group animate-fade-in`}
            style={{
              animationDelay: `${index * 100}ms`,
            }}
            aria-label={button.label}
          >
            <Icon size={20} className="group-hover:scale-110 transition-transform duration-200" />
          </button>
        );
      })}
    </div>
  );
};

export default FloatingContactButton;
