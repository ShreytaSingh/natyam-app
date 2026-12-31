import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { COLORS, RADIUS, SPACING } from '../theme/theme';

function formatSeconds(totalSeconds) {
  if (!totalSeconds || Number.isNaN(totalSeconds) || totalSeconds < 0) {
    return '0:00';
  }
  const mins = Math.floor(totalSeconds / 60);
  const secs = Math.floor(totalSeconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

export default function AdavuAudioPlayer({
  audioSource,
  title,
  bols,
  repetitions = 1,
  onFinish,
  style,
}) {
  const player = useAudioPlayer(audioSource, { updateInterval: 250 });
  const status = useAudioPlayerStatus(player);
  const [currentRep, setCurrentRep] = useState(1);
  const finishedHandledRef = useRef(false);

  useEffect(() => {
    finishedHandledRef.current = false;
    setCurrentRep(1);
  }, [audioSource, repetitions]);

  useEffect(() => {
    if (status?.didJustFinish && !finishedHandledRef.current) {
      finishedHandledRef.current = true;
      if (currentRep < repetitions) {
        setCurrentRep((prev) => prev + 1);
        player.seekTo(0);
        player.play();
      } else {
        setCurrentRep(1);
        if (onFinish) onFinish();
      }
    } else if (!status?.didJustFinish) {
      finishedHandledRef.current = false;
    }
  }, [status?.didJustFinish, currentRep, repetitions, player, onFinish]);

  const currentTime = status?.currentTime || 0;
  const duration = status?.duration || 0;
  const isPlaying = Boolean(status?.playing);
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const handlePlayPause = () => {
    if (isPlaying) {
      player.pause();
    } else {
      if (duration > 0 && currentTime >= duration - 0.3) {
        player.seekTo(0);
      }
      player.play();
    }
  };

  const handleRestart = () => {
    setCurrentRep(1);
    player.seekTo(0);
    player.play();
  };

  return (
    <View style={[styles.card, style]}>
      <View style={styles.headerRow}>
        <View style={styles.badge}>
          <Ionicons name="headset-outline" size={14} color={COLORS.primary} />
          <Text style={styles.badgeText}>AUDIO ONLY</Text>
        </View>
        <Text style={styles.timeText}>
          {formatSeconds(currentTime)} / {formatSeconds(duration)}
        </Text>
      </View>

      {title ? <Text style={styles.title}>{title}</Text> : null}
      {bols ? <Text style={styles.bols}>{bols}</Text> : null}

      <Text style={styles.repText}>
        Repetition {currentRep} of {repetitions}
      </Text>

      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${progressPct}%` }]} />
      </View>

      <View style={styles.controlsRow}>
        <Pressable onPress={handleRestart} style={styles.secondaryBtn} hitSlop={8}>
          <Ionicons name="refresh" size={18} color={COLORS.textOnPrimary} />
          <Text style={styles.secondaryText}>Restart</Text>
        </Pressable>

        <Pressable onPress={handlePlayPause} style={styles.playBtn}>
          <Ionicons
            name={isPlaying ? 'pause' : 'play'}
            size={20}
            color={COLORS.primary}
          />
          <Text style={styles.playText}>{isPlaying ? 'Pause Audio' : 'Play Audio'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: COLORS.accentLight,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    color: COLORS.primary,
  },
  timeText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.accentLight,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textOnPrimary,
  },
  bols: {
    marginTop: 4,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 1.1,
    color: COLORS.accentLight,
  },
  repText: {
    marginTop: 6,
    marginBottom: SPACING.md,
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textOnPrimary,
    opacity: 0.9,
  },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 249, 242, 0.25)',
    overflow: 'hidden',
    marginBottom: SPACING.md,
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.accentLight,
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  secondaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.accentLight,
  },
  secondaryText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textOnPrimary,
  },
  playBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: COLORS.textOnPrimary,
    paddingVertical: 11,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.pill,
  },
  playText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
  },
});
