import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const alt = 'ADRACA - AI-Powered Industrial Automation Platform'
export const size = {
    width: 1200,
    height: 630,
}

export const contentType = 'image/png'

export default async function Image() {
    return new ImageResponse(
        (
            <div
                style={{
                    background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #0a0a0a 100%)',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                }}
            >
                {/* Neon glow effects */}
                <div
                    style={{
                        position: 'absolute',
                        top: '10%',
                        left: '10%',
                        width: '400px',
                        height: '400px',
                        background: 'radial-gradient(circle, rgba(0,240,255,0.3) 0%, transparent 70%)',
                        filter: 'blur(60px)',
                    }}
                />
                <div
                    style={{
                        position: 'absolute',
                        bottom: '10%',
                        right: '10%',
                        width: '400px',
                        height: '400px',
                        background: 'radial-gradient(circle, rgba(168,85,247,0.3) 0%, transparent 70%)',
                        filter: 'blur(60px)',
                    }}
                />

                {/* Content */}
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 10,
                    }}
                >
                    <h1
                        style={{
                            fontSize: '80px',
                            fontWeight: 'bold',
                            background: 'linear-gradient(to right, #00f0ff, #a855f7)',
                            backgroundClip: 'text',
                            color: 'transparent',
                            margin: 0,
                            padding: 0,
                            textAlign: 'center',
                        }}
                    >
                        ADRACA
                    </h1>
                    <p
                        style={{
                            fontSize: '32px',
                            color: '#e5e7eb',
                            margin: '20px 0 0 0',
                            textAlign: 'center',
                            maxWidth: '900px',
                        }}
                    >
                        AI-Powered Industrial Automation Platform
                    </p>
                    <p
                        style={{
                            fontSize: '24px',
                            color: '#9ca3af',
                            margin: '40px 0 0 0',
                            textAlign: 'center',
                        }}
                    >
                        Enterprise Intelligence • Global Reach • Real-Time Insights
                    </p>
                </div>
            </div>
        ),
        {
            ...size,
        }
    )
}
