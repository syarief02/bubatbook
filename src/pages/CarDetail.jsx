import { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams, useLocation, Link } from 'react-router-dom';
import { useCar, checkAvailability } from '../hooks/useCars';
import { carPath, carSlug } from '../utils/carLinks';
import { useAuth } from '../hooks/useAuth';
import { AlertTriangle, Truck } from 'lucide-react';
import CarDatePicker from '../components/CarDatePicker';
import PriceCalculator from '../components/PriceCalculator';
import LoadingSpinner from '../components/LoadingSpinner';
import { calculatePrice, formatMYR, packageLines } from '../utils/pricing';
import { PHOTO_CREDITS, CAR_GALLERIES } from '../utils/carPhotos';
import {
  ArrowLeft,
  Users,
  Fuel,
  Settings2,
  Calendar,
  MapPin,
  Shield,
  CheckCircle,
  Star,
  AlertCircle,
  Loader2,
  Clock,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { PICKUP_TIMES, formatDate, formatTime } from '../utils/dates';

export default function CarDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { user, isVerified } = useAuth();
  const { t, i18n } = useTranslation();
  const lang = i18n.resolvedLanguage;
  // `id` is the page address: the plate (e.g. vjc5290), or the car's id on older links
  const { car, loading, error } = useCar(id);
  const carId = car?.id;
  const [pickupDate, setPickupDate] = useState(searchParams.get('pickup') || '');
  const [returnDate, setReturnDate] = useState(searchParams.get('return') || '');
  // Pick-up time; the car is due back at the same time (24-hour rental days)
  const [pickupTime, setPickupTime] = useState(() =>
    PICKUP_TIMES.includes(searchParams.get('time')) ? searchParams.get('time') : ''
  );
  const [isAvailable, setIsAvailable] = useState(null);
  const [checkingAvailability, setCheckingAvailability] = useState(false);
  // Gallery photo being shown; back to the first one on another car's page
  const [photo, setPhoto] = useState({ carId: id, index: 0 });
  const photoIndex = photo.carId === id ? photo.index : 0;
  const setPhotoIndex = (index) => setPhoto({ carId: id, index });

  // An older link with the car's id: show the plate address instead
  useEffect(() => {
    if (car && id !== carSlug(car)) {
      navigate(`${carPath(car)}${location.search}`, { replace: true });
    }
  }, [car, id, navigate, location.search]);

  // Check availability when dates change
  useEffect(() => {
    if (!pickupDate || !returnDate || !carId) {
      setIsAvailable(null);
      return;
    }
    let cancelled = false;
    async function doCheck() {
      try {
        setCheckingAvailability(true);
        const available = await checkAvailability(carId, pickupDate, returnDate);
        if (!cancelled) setIsAvailable(available);
      } catch (err) {
        console.error('Availability check failed:', err);
        if (!cancelled) setIsAvailable(null);
      } finally {
        if (!cancelled) setCheckingAvailability(false);
      }
    }
    doCheck();
    return () => {
      cancelled = true;
    };
  }, [carId, pickupDate, returnDate]);

  if (loading) return <LoadingSpinner fullScreen />;
  if (error || !car) {
    return (
      <div className="page-container text-center">
        <p className="text-red-400">{t('Car not found')}</p>
        <Link to="/" className="text-violet-400 hover:underline mt-4 inline-block">
          {t('Back to fleet')}
        </Link>
      </div>
    );
  }

  const { days, deposit, tooLong } = calculatePrice(
    car.price_per_day,
    pickupDate,
    returnDate,
    car.long_rental_rates
  );

  function handleBookNow() {
    if (!pickupDate || !returnDate || !pickupTime || days <= 0 || tooLong || !isAvailable) return;
    const checkoutUrl = `/checkout/${car.id}?pickup=${pickupDate}&return=${returnDate}&time=${pickupTime}`;
    if (!user) {
      navigate(`/login?returnTo=${encodeURIComponent(checkoutUrl)}`);
      return;
    }
    navigate(checkoutUrl);
  }

  const features = car.features || [];
  const gallery = CAR_GALLERIES[car.plate_number] || null;
  const shownPhoto = gallery ? gallery[photoIndex] || gallery[0] : car.image_url;

  return (
    <div className="page-container">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-white transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        {t('Back to fleet')}
      </Link>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left: Car Details */}
        <div className="flex-1 min-w-0">
          {/* Image, with the owner's photo gallery when there is one */}
          <div
            className={`rounded-2xl overflow-hidden aspect-[16/9] bg-dark-900 ${PHOTO_CREDITS[car.image_url] || gallery ? 'mb-1.5' : 'mb-6'}`}
          >
            {shownPhoto ? (
              <img
                src={shownPhoto}
                alt={
                  gallery
                    ? t('{{name}}, photo {{photoIndex}} of {{length}}', {
                        name: car.name,
                        photoIndex: photoIndex + 1,
                        length: gallery.length,
                      })
                    : car.name
                }
                className={`w-full h-full ${photoIndex === 0 ? 'object-cover' : 'object-contain'}`}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-dark-800 to-dark-900 flex items-center justify-center">
                <Calendar className="w-16 h-16 text-slate-700" />
              </div>
            )}
          </div>
          {gallery && (
            <div className="flex gap-2 overflow-x-auto pb-1 mb-6">
              {gallery.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setPhotoIndex(i)}
                  aria-label={t('Show photo {{i}}', { i: i + 1 })}
                  className={`shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-colors ${i === photoIndex ? 'border-violet-400' : 'border-transparent opacity-70 hover:opacity-100'}`}
                >
                  <img src={src} alt="" className="w-full h-full object-cover" loading="lazy" />
                </button>
              ))}
            </div>
          )}
          {!gallery && PHOTO_CREDITS[car.image_url] && (
            <p className="text-[11px] text-slate-500 mb-6">
              {t('Photo of a similar vehicle by')} {PHOTO_CREDITS[car.image_url].author},{' '}
              <a
                href={PHOTO_CREDITS[car.image_url].licenseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-300"
              >
                {PHOTO_CREDITS[car.image_url].license}
              </a>
              , via{' '}
              <a
                href={PHOTO_CREDITS[car.image_url].source}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-slate-300"
              >
                Wikimedia Commons
              </a>{' '}
              ({PHOTO_CREDITS[car.image_url].changes}).
            </p>
          )}

          {/* Car Info */}
          <div className="glass-card mb-6">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">{car.name}</h1>
                <div className="flex items-center gap-3">
                  <p className="text-slate-400">
                    {car.brand} {car.model} · {car.year}
                  </p>
                  {car.plate_number && (
                    <span className="text-xs font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/10">
                      {car.plate_number}
                    </span>
                  )}
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-2xl font-bold gradient-text">{formatMYR(car.price_per_day)}</p>
                <p className="text-xs text-slate-500">{t('per day')}</p>
                {packageLines(car.long_rental_rates, lang).map((line) => (
                  <p key={line} className="text-xs text-slate-400">
                    {line}
                  </p>
                ))}
                {car.long_rental_rates?.max_days && (
                  <p className="text-xs text-slate-500">
                    {t('Max {{max_days}} days', { max_days: car.long_rental_rates.max_days })}
                  </p>
                )}
              </div>
            </div>

            {/* Specs Grid */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[
                {
                  icon: Settings2,
                  label: t('Transmission'),
                  value: t(car.transmission || ''),
                },
                {
                  icon: Users,
                  label: t('Seats'),
                  value: t('{{seats}} seats', { seats: car.seats }),
                },
                { icon: Fuel, label: t('Fuel'), value: car.fuel_type },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="glass-card !p-3 text-center">
                  <Icon className="w-5 h-5 text-violet-400 mx-auto mb-1" />
                  <p className="text-xs text-slate-500">{label}</p>
                  <p className="text-sm font-medium text-white capitalize">{value}</p>
                </div>
              ))}
            </div>

            {/* Features */}
            {features.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-white mb-3">{t('Features')}</h3>
                <div className="flex flex-wrap gap-2">
                  {features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/5 text-xs text-slate-300"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Trust Section */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { icon: Shield, text: t('Fully Insured') },
              { icon: CheckCircle, text: t('Verified Vehicle') },
              { icon: Star, text: t('Premium Maintained') },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 glass-card !p-3">
                <Icon className="w-4 h-4 text-green-400 shrink-0" />
                <span className="text-xs text-slate-400">{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Booking Panel (Sticky) */}
        <div className="lg:w-96 shrink-0">
          <div className="lg:sticky lg:top-24 space-y-4">
            <div className="glass-card glow-sm animate-pulse-glow">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-violet-400" />
                {t('Book This Car')}
              </h3>

              <CarDatePicker
                carId={carId}
                pickupDate={pickupDate}
                returnDate={returnDate}
                onPickupChange={setPickupDate}
                onReturnChange={setReturnDate}
                className="mb-4"
              />

              <div className="mb-4">
                <label htmlFor="pickup-time" className="input-label flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-violet-400" />
                  {t('Pick-up time')}
                </label>
                <select
                  id="pickup-time"
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  className="input-field"
                >
                  <option value="">{t('Choose a time')}</option>
                  {PICKUP_TIMES.map((time) => (
                    <option key={time} value={time}>
                      {formatTime(time)}
                    </option>
                  ))}
                </select>
                {pickupTime && returnDate && days > 0 && (
                  <p className="text-xs text-slate-500 mt-1.5">
                    {t('Return by {{time}} on {{date}}. A rental day is 24 hours.', {
                      time: formatTime(pickupTime),
                      date: formatDate(returnDate),
                    })}
                  </p>
                )}
              </div>

              {car.requires_gdl && (
                <div className="mb-4 flex items-start gap-2 px-3 py-2.5 rounded-xl bg-violet-500/10 border border-violet-500/20 text-xs text-violet-200">
                  <Truck className="w-4 h-4 shrink-0 mt-0.5 text-violet-400" />
                  <span>
                    {t(
                      'Commercial vehicle: you need a GDL (Goods Driving Licence) valid until the return date. Add it in'
                    )}{' '}
                    <Link to="/verify?gdl=1" className="underline hover:text-white">
                      {t('Verify Account')}
                    </Link>
                    .
                  </span>
                </div>
              )}

              {/* Availability indicator */}
              {pickupDate && returnDate && days > 0 && (
                <div className="mb-4">
                  {checkingAvailability ? (
                    <div className="flex items-center gap-2 text-sm text-slate-400">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {t('Checking availability...')}
                    </div>
                  ) : isAvailable === true ? (
                    <div className="flex items-center gap-2 text-sm text-green-400">
                      <CheckCircle className="w-4 h-4" />
                      {t('Available for selected dates!')}
                    </div>
                  ) : isAvailable === false ? (
                    <div className="flex items-center gap-2 text-sm text-red-400">
                      <AlertCircle className="w-4 h-4" />
                      {t(
                        'Not available for these dates. Booked days are greyed out in the calendar.'
                      )}
                    </div>
                  ) : null}
                </div>
              )}

              {user && !isVerified ? (
                <div className="text-center">
                  <div className="flex items-center gap-2 justify-center text-sm text-yellow-400 mb-3">
                    <AlertTriangle className="w-4 h-4" />
                    {t('Account not verified')}
                  </div>
                  <p className="text-xs text-slate-500 mb-3">
                    {t('You need to verify your identity before booking.')}
                  </p>
                  <Link to="/verify" className="btn-primary w-full inline-block text-center">
                    {t('Verify Now')}
                  </Link>
                </div>
              ) : (
                <>
                  <button
                    onClick={handleBookNow}
                    disabled={
                      !pickupDate ||
                      !returnDate ||
                      !pickupTime ||
                      days <= 0 ||
                      tooLong ||
                      checkingAvailability ||
                      isAvailable === false
                    }
                    className="btn-primary w-full !py-4 text-base"
                  >
                    {!user
                      ? t('Sign in to Book')
                      : checkingAvailability
                        ? t('Checking...')
                        : isAvailable === false
                          ? t('Not Available')
                          : days > 0 && !pickupTime
                            ? t('Choose a Pick-up Time')
                            : days > 0
                              ? t('Book Now · Pay {{deposit}} Deposit', {
                                  deposit: formatMYR(deposit),
                                })
                              : t('Select Dates')}
                  </button>

                  {!user && (
                    <p className="text-xs text-slate-500 mt-2 text-center">
                      {t('You need to sign in before booking.')}
                    </p>
                  )}
                </>
              )}

              <p className="text-xs text-slate-500 mt-3 text-center">
                <Link to="/terms" className="underline hover:text-slate-300">
                  {t('Rental terms (Terma & Syarat)')}
                </Link>
              </p>
            </div>

            {days > 0 && (
              <PriceCalculator
                pricePerDay={car.price_per_day}
                pickupDate={pickupDate}
                returnDate={returnDate}
                rates={car.long_rental_rates}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
