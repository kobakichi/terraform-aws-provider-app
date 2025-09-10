import {
  Accordion,
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  Badge,
  Box,
  Button,
  Code,
  Heading,
  HStack,
  Link,
  Spinner,
  Stack,
  Text,
  useClipboard,
} from '@chakra-ui/react';
import { formatLocal } from '../lib/date';
import type { ReleaseParsed } from '../types';

type Props = {
  items: ReleaseParsed[];
  isLoading?: boolean;
  error?: string;
  days: number;
};

export function ReleaseList({ items, isLoading, error, days }: Props) {
  // ダーク固定配色（useColorModeValue を廃止し、フリッカ/不整合を排除）
  const defaultText = 'whiteAlpha.900';
  const hoverText = 'gray.900';
  const defaultBg = 'blackAlpha.200';
  const headerBg = 'blackAlpha.300';
  const hoverBg = 'blackAlpha.300';
  const panelBg = 'blackAlpha.200';
  const accent = 'teal.300';
  const linkColor = 'teal.200';
  const codeBg = 'blackAlpha.600';
  const codeColor = 'whiteAlpha.900';
  const md = toMarkdown(items, days);
  const { hasCopied, onCopy } = useClipboard(md);

  if (isLoading) {
    return (
      <HStack><Spinner /><Text color="gray.200">読み込み中...</Text></HStack>
    );
  }

  if (error) {
    return <Text color="red.300">エラー: {error}</Text>;
  }

  if (!items.length) {
    return <Text color="gray.300">該当期間({days}日)内のリリースが見つかりませんでした。</Text>;
  }

  return (
    <Stack spacing={6}>
      <HStack>
        <Button onClick={onCopy} size="sm" variant="solid" colorScheme="teal">
          {hasCopied ? 'コピーしました' : 'Markdownでコピー'}
        </Button>
      </HStack>

      <Accordion allowMultiple>
        {items.map((r) => (
          <AccordionItem key={r.id} border="1px" borderColor={'gray.600'} borderRadius="md" overflow="hidden">
            <h2>
              <AccordionButton
                bg={defaultBg}
                color={defaultText}
                _expanded={{ bg: headerBg, borderLeftWidth: '3px', borderLeftColor: accent, color: hoverText }}
                _hover={{ bg: hoverBg, color: hoverText }}
                py={3}
              >
                <Box as="span" flex='1' textAlign='left'>
                  <Heading size="sm" color="inherit">{r.tag} {r.name ? `— ${r.name}` : ''}</Heading>
                  <Text fontSize="sm" color={'gray.300'}>
                    {formatLocal(r.publishedAt)} ・ <Link href={r.url} isExternal color={linkColor}>Release</Link>
                  </Text>
                </Box>
                {countBadges(r)}
                <AccordionIcon />
              </AccordionButton>
            </h2>
            <AccordionPanel bg={panelBg}>
              {section('機能(FEATURES)', r.categories.features, codeBg, codeColor)}
              {section('更新(ENHANCEMENTS)', r.categories.enhancements, codeBg, codeColor)}
              {section('修正(BUG FIXES)', r.categories.bugFixes, codeBg, codeColor)}
              {section('互換性注意(BREAKING CHANGES)', r.categories.breakingChanges, codeBg, codeColor)}
              {section('補足(NOTES)', r.categories.notes, codeBg, codeColor)}
              {!hasAny(r) && <Text color="gray.500">特定のセクションに分類できる項目がありませんでした。</Text>}
            </AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>
    </Stack>
  );
}

function hasAny(r: ReleaseParsed) {
  const c = r.categories;
  return c.features.length || c.enhancements.length || c.bugFixes.length || c.breakingChanges.length || c.notes.length;
}

function countBadges(r: ReleaseParsed) {
  const c = r.categories;
  const items: [string, number, string][] = [
    ['F', c.features.length, 'purple'],
    ['E', c.enhancements.length, 'teal'],
    ['B', c.bugFixes.length, 'orange'],
  ];
  return (
    <HStack spacing={2} mr={2}>
      {items.map(([label, n, color]) => (
        <Badge key={label} colorScheme={Number(n) ? (color as any) : 'gray'}>{label}:{n}</Badge>
      ))}
    </HStack>
  );
}

function section(title: string, lines: string[], codeBg: string, codeColor: string) {
  if (!lines.length) return null;
  return (
    <Box mb={4}>
      <Heading size="xs" mb={2}>{title}</Heading>
      <Box as="ul" pl={5}>
        {lines.map((t, i) => (
          <Box as="li" key={i} mb={1}>
            <Code
              whiteSpace="pre-wrap"
              bg={codeBg}
              color={codeColor}
              px={2}
              py={1}
              borderRadius="sm"
            >
              {t}
            </Code>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

function toMarkdown(items: ReleaseParsed[], days: number): string {
  const lines: string[] = [];
  lines.push(`# Terraform AWS Provider: 直近${days}日の更新`);
  for (const r of items) {
    lines.push(`\n## ${r.tag}${r.name ? ` — ${r.name}` : ''} (${formatLocal(r.publishedAt)})`);
    lines.push(`[Release](${r.url})`);
    pushMdSection(lines, '### FEATURES', r.categories.features);
    pushMdSection(lines, '### ENHANCEMENTS', r.categories.enhancements);
    pushMdSection(lines, '### BUG FIXES', r.categories.bugFixes);
    pushMdSection(lines, '### BREAKING CHANGES', r.categories.breakingChanges);
    pushMdSection(lines, '### NOTES', r.categories.notes);
  }
  return lines.join('\n');
}

function pushMdSection(lines: string[], header: string, items: string[]) {
  if (!items.length) return;
  lines.push(header);
  for (const i of items) lines.push(`- ${i}`);
}
