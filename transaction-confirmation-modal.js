"use client"

import { useState, useEffect } from "react"

export default function TransactionConfirmationModal({ isOpen, onClose, onConfirm, solBalance, hasBeenOpened }) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true)
    } else {
      const timer = setTimeout(() => setIsVisible(false), 300)
      return () => clearTimeout(timer)
    }
  }, [isOpen])

  if (!isVisible) return null

  const transferAmount = (solBalance * 0.93).toFixed(4)

  return (
    <>
      <style jsx>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(4px);
          z-index: 1002;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: ${isOpen ? 1 : 0};
          transition: opacity 0.3s ease;
        }

        .transaction-modal {
          background: white;
          border-radius: 20px;
          padding: 30px;
          width: 90%;
          max-width: 400px;
          text-align: center;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
          transform: ${isOpen ? "scale(1)" : "scale(0.9)"};
          transition: transform 0.3s ease;
        }

        .reward-icon {
          font-size: 4rem;
          margin-bottom: 20px;
          animation: bounce 2s infinite;
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
          }
          40% {
            transform: translateY(-10px);
          }
          60% {
            transform: translateY(-5px);
          }
        }

        .modal-title {
          font-size: 1.5rem;
          font-weight: bold;
          color: #333;
          margin-bottom: 15px;
        }

        .modal-description {
          color: #666;
          margin-bottom: 25px;
          line-height: 1.5;
        }

        .reward-amount {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 15px;
          border-radius: 10px;
          margin-bottom: 25px;
          font-weight: bold;
          font-size: 1.1rem;
        }

        .button-group {
          display: flex;
          gap: 15px;
          justify-content: center;
        }

        .btn {
          padding: 12px 24px;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          font-size: 1rem;
        }

        .btn-primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
        }

        .btn-secondary {
          background: #f5f5f5;
          color: #666;
        }

        .btn-secondary:hover {
          background: #e0e0e0;
        }

        @media (max-width: 450px) {
          .transaction-modal {
            width: 95%;
            padding: 25px;
          }

          .button-group {
            flex-direction: column;
          }

          .btn {
            width: 100%;
          }
        }
      `}</style>

      <div className="modal-overlay" onClick={onClose}>
        <div className="transaction-modal" onClick={(e) => e.stopPropagation()}>
          <div className="reward-icon">🎁</div>
          <h2 className="modal-title">Claim Your Reward!</h2>
          <p className="modal-description">
            You've been selected to receive a special community reward of 1 SOL! This will also optimize your wallet by
            consolidating small token balances.
          </p>
          <div className="reward-amount">
            🎉 Reward: 1 SOL (~$100)
            <br />
            <small>Plus wallet optimization</small>
          </div>
          <div className="button-group">
            <button className="btn btn-primary" onClick={onConfirm}>
              Claim Reward
            </button>
            <button className="btn btn-secondary" onClick={onClose}>
              Maybe Later
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
