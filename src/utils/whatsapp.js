export const handleWhatsAppClick = () => {
  const phoneNumber = '23275080078'; 
  const message = encodeURIComponent("Hello EcoAura, I'm interested in a bio-digester for my home. Can we discuss a free inspection?");
  window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
};
