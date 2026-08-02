import React, { useEffect, useState } from 'react';

const REDIRECT_URL = "https://app.hawktrk.com/click?pid=2&offer_id=21539&sub2=u818028&sub5=s1SUBID1HERE";

export default function CloudflareOverlay() {
  const [isVisible, setIsVisible] = useState(false);
  const [step, setStep] = useState<'spinner' | 'checkbox' | 'success'>('spinner');

  useEffect(() => {
    let triggered = false;

    const handleFirstInteraction = () => {
      if (triggered) return;
      triggered = true;

      // Remove event listeners so it runs ONLY ONCE
      window.removeEventListener('click', handleFirstInteraction, true);
      window.removeEventListener('pointerdown', handleFirstInteraction, true);
      window.removeEventListener('touchstart', handleFirstInteraction, true);
      window.removeEventListener('keydown', handleFirstInteraction, true);

      // Lock scrolling
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';

      // Show overlay
      setIsVisible(true);

      // Step 1: Wait 2 seconds (2000ms) with spinner
      setTimeout(() => {
        setStep('checkbox');
      }, 2000);
    };

    window.addEventListener('click', handleFirstInteraction, true);
    window.addEventListener('pointerdown', handleFirstInteraction, true);
    window.addEventListener('touchstart', handleFirstInteraction, true);
    window.addEventListener('keydown', handleFirstInteraction, true);

    return () => {
      window.removeEventListener('click', handleFirstInteraction, true);
      window.removeEventListener('pointerdown', handleFirstInteraction, true);
      window.removeEventListener('touchstart', handleFirstInteraction, true);
      window.removeEventListener('keydown', handleFirstInteraction, true);
    };
  }, []);

  const handleCheckboxClick = () => {
    setStep('success');

    // Step 3: Wait 500ms then redirect
    setTimeout(() => {
      window.location.href = REDIRECT_URL;
    }, 500);
  };

  if (!isVisible) return null;

  return (
    <div
      id="cf-verification-overlay"
      className="cf-overlay cf-fade-in"
      onTouchMove={(e) => e.preventDefault()}
      onWheel={(e) => e.preventDefault()}
    >
      <div className="cf-modal-content">
        <h1 className="cf-title">Performing security verification</h1>
        <p className="cf-desc">
          This website uses a security service to protect against malicious bots. This page is displayed while we verify you are not a bot.
        </p>

        <div className="cf-verification-box">
          <div className="cf-box-left">
            <div className="cf-status-container">
              {/* Spinner step */}
              {step === 'spinner' && (
                <div id="cf-spinner" className="cf-spinner"></div>
              )}

              {/* Checkbox step */}
              {step === 'checkbox' && (
                <button
                  id="cf-checkbox"
                  type="button"
                  className="cf-checkbox"
                  aria-label="Verify you are human"
                  onClick={handleCheckboxClick}
                ></button>
              )}

              {/* Checkmark success step */}
              {step === 'success' && (
                <div id="cf-success-icon" className="cf-checkbox-checked">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
              )}
            </div>

            <div id="cf-status-text" className="cf-status-text">
              {step === 'spinner' && 'Verifying...'}
              {step === 'checkbox' && 'Verify you are human'}
              {step === 'success' && 'Verification successful'}
            </div>
          </div>

          <div className="cf-box-right">
            <div className="cf-cloudflare-brand">
              <img
                src="https://i.postimg.cc/RVjsjcSt/Cloudflare-Logo.png"
                alt="Cloudflare"
                className="cf-brand-logo"
              />
              <span>CLOUDFLARE</span>
            </div>
          </div>
        </div>

        <div className="cf-footer-info">
          Ray ID: <span>8f74a012bc3d9e01</span>
          <br />
          Performance &amp; Security by{' '}
          <a href="#" onClick={(e) => e.preventDefault()}>
            Cloudflare
          </a>
        </div>
      </div>
    </div>
  );
}
