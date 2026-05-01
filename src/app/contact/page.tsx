
import ContactForm from '@/components/contact-form';

export default function ContactPage() {
  return (
    <div className="py-20 px-4 min-h-[80vh] flex flex-col justify-center">
      <div className="max-w-4xl mx-auto w-full">
        <div className="text-center mb-16">
          <h1 className="text-6xl md:text-8xl font-bold text-gradient mb-8">Start the Build.</h1>
          <p className="text-white/40 text-xl max-w-2xl mx-auto">
            Tell us about your mission. Our technical strategists will get back to you within 12 hours.
          </p>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
