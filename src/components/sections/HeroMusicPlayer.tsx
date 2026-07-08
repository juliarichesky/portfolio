import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Tooltip } from '@/components/ui/Tooltip'
import { site } from '@/constants'
import { cn } from '@/utils'

const VOLUME_STEP = 0.1

type HeroMusicPlayerProps = {
  variant?: 'footer' | 'bar' | 'nav'
}

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'

  const minutes = Math.floor(seconds / 60)
  const remaining = Math.floor(seconds % 60)

  return `${minutes}:${remaining.toString().padStart(2, '0')}`
}

function RetroButton({
  label,
  tooltip,
  onClick,
  disabled,
  children,
}: {
  label: string
  tooltip?: string
  onClick: () => void
  disabled?: boolean
  children: ReactNode
}) {
  return (
    <Tooltip label={tooltip ?? label}>
      <button
        type="button"
        aria-label={label}
        disabled={disabled}
        onClick={onClick}
        className="retro-player__btn"
      >
        {children}
      </button>
    </Tooltip>
  )
}

function PrevIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-3.5" fill="currentColor">
      <path d="M6 6h2v12H6V6zm10 0-9 6 9 6V6z" />
    </svg>
  )
}

function NextIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-3.5" fill="currentColor">
      <path d="M16 6h2v12h-2V6zM7 6l9 6-9 6V6z" />
    </svg>
  )
}

function PlayIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-3.5" fill="currentColor">
      <path d="M8 5v14l11-7L8 5z" />
    </svg>
  )
}

function PauseIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-3.5" fill="currentColor">
      <path d="M6 5h4v14H6V5zm8 0h4v14h-4V5z" />
    </svg>
  )
}

function VolumeDownIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-3.5" fill="currentColor">
      <path d="M11 5 6 9H3v6h3l5 4V5zm11 7h-8v-2h8v2z" />
    </svg>
  )
}

function VolumeUpIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-3.5" fill="currentColor">
      <path d="M11 5 6 9H3v6h3l5 4V5zm11 1h-3v3h-3v2h3v3h2v-3h3v-2h-3V8z" />
    </svg>
  )
}

export function HeroMusicPlayer({ variant = 'footer' }: HeroMusicPlayerProps) {
  const { playlist } = site
  const audioRef = useRef<HTMLAudioElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const playingRef = useRef(false)

  const [trackIndex, setTrackIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(0.7)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const track = playlist[trackIndex]
  const hasPrev = trackIndex > 0
  const hasNext = trackIndex < playlist.length - 1

  playingRef.current = playing

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = volume
  }, [volume])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    const onTimeUpdate = () => setCurrentTime(audio.currentTime)
    const onLoadedMetadata = () => setDuration(audio.duration)
    const onEnded = () => {
      if (hasNext) {
        playingRef.current = true
        setTrackIndex((index) => index + 1)
        return
      }

      setPlaying(false)
    }

    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('timeupdate', onTimeUpdate)
    audio.addEventListener('loadedmetadata', onLoadedMetadata)
    audio.addEventListener('ended', onEnded)

    return () => {
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('timeupdate', onTimeUpdate)
      audio.removeEventListener('loadedmetadata', onLoadedMetadata)
      audio.removeEventListener('ended', onEnded)
    }
  }, [hasNext, trackIndex])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const resume = playingRef.current

    audio.pause()
    audio.src = track.src
    audio.load()
    setCurrentTime(0)
    setDuration(0)

    if (!resume) return

    void audio.play().catch(() => setPlaying(false))
  }, [trackIndex, track.src])

  const togglePlay = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      try {
        await audio.play()
      } catch {
        setPlaying(false)
      }
      return
    }

    audio.pause()
  }

  const goToTrack = (index: number) => {
    if (index < 0 || index >= playlist.length) return
    playingRef.current = playing
    setTrackIndex(index)
  }

  const seek = (clientX: number) => {
    const audio = audioRef.current
    const progress = progressRef.current
    if (!audio || !progress || !Number.isFinite(duration) || duration <= 0) return

    const rect = progress.getBoundingClientRect()
    const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1)
    audio.currentTime = ratio * duration
    setCurrentTime(audio.currentTime)
  }

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  return (
    <div
      className={cn(
        'retro-player',
        variant === 'bar' && 'retro-player--bar',
        variant === 'nav' && 'retro-player--nav',
      )}
    >
      <audio ref={audioRef} src={track.src} preload="metadata" />

      <div className="retro-player__transport">
        <RetroButton
          label="faixa anterior"
          tooltip="voltar"
          disabled={!hasPrev}
          onClick={() => goToTrack(trackIndex - 1)}
        >
          <PrevIcon />
        </RetroButton>
        <RetroButton
          label={playing ? 'pausar' : 'tocar'}
          tooltip={playing ? 'pausar' : 'tocar'}
          onClick={togglePlay}
        >
          {playing ? <PauseIcon /> : <PlayIcon />}
        </RetroButton>
        <RetroButton
          label="próxima faixa"
          tooltip="avançar"
          disabled={!hasNext}
          onClick={() => goToTrack(trackIndex + 1)}
        >
          <NextIcon />
        </RetroButton>
      </div>

      <p className="retro-player__track" title={`${track.artist} — ${track.title}`}>
        <span className="text-fg">{track.artist}</span>
        <span className="text-faint"> — </span>
        <span>{track.title}</span>
      </p>

      <div
        ref={progressRef}
        role="slider"
        aria-label="progresso da faixa"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
        tabIndex={0}
        className="retro-player__progress"
        onClick={(event) => seek(event.clientX)}
        onKeyDown={(event) => {
          const audio = audioRef.current
          if (!audio || !Number.isFinite(duration)) return

          if (event.key === 'ArrowRight') {
            audio.currentTime = Math.min(duration, audio.currentTime + 5)
          }

          if (event.key === 'ArrowLeft') {
            audio.currentTime = Math.max(0, audio.currentTime - 5)
          }
        }}
      >
        <span className="retro-player__progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <span className="retro-player__time">{formatTime(currentTime)}</span>

      <div className="retro-player__volume">
        <RetroButton
          label="diminuir volume"
          tooltip="diminuir"
          onClick={() => setVolume((value) => Math.max(0, value - VOLUME_STEP))}
        >
          <VolumeDownIcon />
        </RetroButton>
        <span className="retro-player__volume-level">{Math.round(volume * 100)}</span>
        <RetroButton
          label="aumentar volume"
          tooltip="aumentar"
          onClick={() => setVolume((value) => Math.min(1, value + VOLUME_STEP))}
        >
          <VolumeUpIcon />
        </RetroButton>
      </div>
    </div>
  )
}
