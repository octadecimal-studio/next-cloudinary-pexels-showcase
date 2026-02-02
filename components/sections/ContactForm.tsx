'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState, useRef, useMemo } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import type { ContactSectionData } from '@/lib/api';
import { generateMapSearchUrl } from '@/lib/api';

interface ContactFormProps {
  contact: ContactSectionData;
}

export default function ContactForm({ contact }: ContactFormProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  // Dynamiczny schemat walidacji na podstawie danych z API
  const formSchema = useMemo(() => z.object({
    name: z.string().min(2, contact.form.validation.name),
    email: z.string().email(contact.form.validation.email),
    phone: z.string().min(9, contact.form.validation.phone),
    topic: z.string().min(1, contact.form.validation.topic),
    message: z.string().min(10, contact.form.validation.message),
    rodo: z.boolean().refine(val => val === true, contact.form.validation.rodo),
  }), [contact.form.validation]);

  type FormData = z.infer<typeof formSchema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    console.log('Form data:', data);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  // Generuj URL mapy na podstawie adresu z API
  const mapUrl = generateMapSearchUrl(contact.info.address);

  return (
    <section ref={ref} id="kontakt" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-primary-dark-brown mb-4">
            {contact.title}
          </h2>
          <p className="text-lg text-primary-brown max-w-2xl mx-auto">
            {contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Formularz */}
          <motion.div
            initial={{ opacity: 1, x: 0 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  key="success"
                  className="bg-green-100 border border-green-400 text-green-700 px-6 py-4 rounded-lg"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 1.00 }}
                >
                  <p className="font-semibold">{contact.form.successMessage.title}</p>
                  <p>{contact.form.successMessage.text}</p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-6"
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <motion.div
                    initial={{ opacity: 1, y: 0 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    <label className="block text-primary-dark-brown font-semibold mb-2">
                      {contact.form.fields.name.label} {contact.form.fields.name.required && '*'}
                    </label>
                    <input
                      {...register('name')}
                      className="w-full px-4 py-3 rounded-lg border border-primary-brown/30 focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 transition-all"
                    />
                    {errors.name && (
                      <motion.p
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-red-500 text-sm mt-1"
                      >
                        {errors.name.message}
                      </motion.p>
                    )}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 1, y: 0 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.15 }}
                  >
                    <label className="block text-primary-dark-brown font-semibold mb-2">
                      {contact.form.fields.email.label} {contact.form.fields.email.required && '*'}
                    </label>
                    <input
                      type="email"
                      {...register('email')}
                      className="w-full px-4 py-3 rounded-lg border border-primary-brown/30 focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 transition-all"
                    />
                    {errors.email && (
                      <motion.p
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-red-500 text-sm mt-1"
                      >
                        {errors.email.message}
                      </motion.p>
                    )}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 1, y: 0 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.2 }}
                  >
                    <label className="block text-primary-dark-brown font-semibold mb-2">
                      {contact.form.fields.phone.label} {contact.form.fields.phone.required && '*'}
                    </label>
                    <input
                      type="tel"
                      {...register('phone')}
                      className="w-full px-4 py-3 rounded-lg border border-primary-brown/30 focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 transition-all"
                    />
                    {errors.phone && (
                      <motion.p
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-red-500 text-sm mt-1"
                      >
                        {errors.phone.message}
                      </motion.p>
                    )}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 1, y: 0 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.25 }}
                  >
                    <label className="block text-primary-dark-brown font-semibold mb-2">
                      {contact.form.fields.topic.label} {contact.form.fields.topic.required && '*'}
                    </label>
                    <select
                      {...register('topic')}
                      className="w-full px-4 py-3 rounded-lg border border-primary-brown/30 focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 transition-all"
                    >
                      {contact.form.fields.topic.options?.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    {errors.topic && (
                      <motion.p
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-red-500 text-sm mt-1"
                      >
                        {errors.topic.message}
                      </motion.p>
                    )}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 1, y: 0 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.3 }}
                  >
                    <label className="block text-primary-dark-brown font-semibold mb-2">
                      {contact.form.fields.message.label} {contact.form.fields.message.required && '*'}
                    </label>
                    <textarea
                      {...register('message')}
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border border-primary-brown/30 focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20 transition-all"
                    />
                    {errors.message && (
                      <motion.p
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-red-500 text-sm mt-1"
                      >
                        {errors.message.message}
                      </motion.p>
                    )}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 1, y: 0 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.35 }}
                  >
                    <label className="flex items-start gap-2">
                      <input
                        type="checkbox"
                        {...register('rodo')}
                        className="mt-1"
                      />
                      <span className="text-sm text-primary-brown">
                        {contact.form.fields.rodo.label} {contact.form.fields.rodo.required && '*'}
                      </span>
                    </label>
                    {errors.rodo && (
                      <motion.p
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-red-500 text-sm mt-1"
                      >
                        {errors.rodo.message}
                      </motion.p>
                    )}
                  </motion.div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-accent-gold text-primary-dark-brown px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-500 transition-colors shadow-lg"
                  >
                    {contact.form.submitButton}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Dane kontaktowe */}
          <motion.div
            initial={{ opacity: 1, x: 0 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-neutral-cream p-8 rounded-xl shadow-md"
          >
            <h3 className="text-2xl font-semibold text-primary-dark-brown mb-6">
              {contact.info.title}
            </h3>
            <div className="space-y-4 text-primary-brown">
              <div>
                <strong className="text-primary-dark-brown">Email:</strong>
                <p>{contact.info.email}</p>
              </div>
              <div>
                <strong className="text-primary-dark-brown">Telefon:</strong>
                <p>{contact.info.phone}</p>
              </div>
              <div>
                <strong className="text-primary-dark-brown">Adres:</strong>
                <p>{contact.info.address.street}<br />{contact.info.address.zip} {contact.info.address.city}</p>
              </div>
              <div>
                <strong className="text-primary-dark-brown">{contact.info.hours.label}:</strong>
                <p>{contact.info.hours.weekdays}<br />{contact.info.hours.weekend}</p>
              </div>
            </div>
            <div className="mt-8">
              <iframe
                src={mapUrl}
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                className="rounded-lg"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
