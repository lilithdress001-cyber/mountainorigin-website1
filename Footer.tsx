import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, MessageCircle } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const services = [
    { name: 'Hero Product Strategy', path: '/services' },
    { name: 'Cross-Border Services', path: '/services' },
    { name: 'Consumer Insights', path: '/services' },
    { name: 'Product Development', path: '/services' },
  ];

  const company = [
    { name: 'About Us', path: '/about' },
    { name: 'Case Studies', path: '/case-studies' },
    { name: 'Insights', path: '/insights' },
    { name: 'Contact', path: '/contact' },
  ];

  const socialLinks = [
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Facebook, href: '#', label: 'Facebook' },
  ];

  return (
    <footer className="bg-primary text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                <span className="font-heading font-bold text-xl text-white">M</span>
              </div>
              <div>
                <span className="font-heading font-bold text-lg block">MOG</span>
                <span className="font-body text-sm text-slate-300">山原咨询</span>
              </div>
            </div>
            <p className="font-body text-slate-300 text-sm leading-relaxed mb-6">
              Based in Shanghai, MOG specializes in Hero Product Strategy and cross-border consulting. We help enterprises transform products into market-leading brands through data-driven insights and innovative strategies.
            </p>

            {/* WeChat Section */}
            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
              <div className="flex items-center gap-3 mb-3">
                <MessageCircle className="w-5 h-5 text-secondary" />
                <span className="font-heading font-semibold">WeChat Public Account</span>
              </div>
              <p className="font-body text-slate-300 text-sm mb-2">Follow us for latest insights:</p>
              <p className="font-body text-secondary font-semibold text-lg">山原跨境出海企业服务</p>
              <p className="font-body text-slate-400 text-xs mt-2">
                Get cross-border strategies and market insights
              </p>
            </div>

            <div className="flex space-x-4 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-secondary transition-colors duration-200"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    to={service.path}
                    className="font-body text-slate-300 text-sm hover:text-secondary transition-colors duration-200"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Company</h4>
            <ul className="space-y-3">
              {company.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="font-body text-slate-300 text-sm hover:text-secondary transition-colors duration-200"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <span className="font-body text-slate-300 text-sm">
                  Shanghai, China<br />
                  Headquarters
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-secondary flex-shrink-0" />
                <a href="tel:+8615021636593" className="font-body text-slate-300 text-sm hover:text-secondary transition-colors">
                  +86 150 2163 6593
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-secondary flex-shrink-0" />
                <a href="mailto:wangruini@mountainorigin.cn" className="font-body text-slate-300 text-sm hover:text-secondary transition-colors">
                  wangruini@mountainorigin.cn
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-body text-slate-400 text-sm">
              &copy; {currentYear} MOG (山原咨询). All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="font-body text-slate-400 text-sm hover:text-secondary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="font-body text-slate-400 text-sm hover:text-secondary transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
