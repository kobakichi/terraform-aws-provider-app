
import {
  Box,
  Container,
  Heading,
  Text,
  Stack,
  Link,
  Divider,
  HStack,
  Button,
} from '@chakra-ui/react';
// 背景はポータルで別DOMへ描画する
import { ReleaseList } from './components/ReleaseList';
import { fetchReleasesSince } from './api/github';
import { useQuery } from '@tanstack/react-query';
import { daysAgo } from './lib/date';

export default function App() {
  const DAYS = 7;

  // refetchのたびに“今から7日前”を計算するため、queryFn内でdaysAgoを呼ぶ
  const query = useQuery({
    queryKey: ['releases-7d'],
    queryFn: () => fetchReleasesSince(daysAgo(DAYS)),
  });

  return (
    <Box py={8} position="relative" zIndex={0} minH="100vh">
      <Container maxW="5xl" position="relative" zIndex={10} color="whiteAlpha.900">
        <Stack spacing={6} bg="blackAlpha.300" borderRadius="lg" p={6} boxShadow="lg">
          <Heading size="lg" color="whiteAlpha.900">Terraform AWS Provider — 直近1週間の更新確認</Heading>
          <Text color="gray.300">
            データ元: {' '}
            <Link href="https://github.com/hashicorp/terraform-provider-aws/releases" isExternal color="teal.200">
              GitHub Releases
            </Link>
            {' '}のリリースノート(FEATURES/ENHANCEMENTS/BUG FIXES)を解析しています。
          </Text>

          <HStack>
            <Button onClick={() => query.refetch()} isLoading={query.isFetching} variant="solid" colorScheme="teal" size="sm">
              今すぐ再取得
            </Button>
          </HStack>

          <Divider />

          <ReleaseList
            items={query.data || []}
            isLoading={query.isLoading}
            error={query.error instanceof Error ? query.error.message : undefined}
            days={DAYS}
          />
        </Stack>
      </Container>
    </Box>
  );
}
