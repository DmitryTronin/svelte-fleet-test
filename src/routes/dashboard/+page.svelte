<script>
	import Container from '$lib/components/layout/Container.svelte';
	import PageHeader from '$lib/components/layout/PageHeader.svelte';
	import Grid from '$lib/components/layout/Grid.svelte';
	import Card from '$lib/components/ui/Card.svelte';
	import Badge from '$lib/components/ui/Badge.svelte';
	import LineChart from '$lib/components/charts/LineChart.svelte';
	import BarChart from '$lib/components/charts/BarChart.svelte';
	import DoughnutChart from '$lib/components/charts/DoughnutChart.svelte';
	import { formatCurrency, formatDate } from '$lib/utils/format.js';
	import { CHART_COLORS } from '$lib/utils/constants.js';

	export let data;

	// Prepare chart data
	$: revenueChartData = {
		labels: data.analytics.revenue.monthly.map((m) => m.month),
		datasets: [
			{
				label: 'Revenue',
				data: data.analytics.revenue.monthly.map((m) => m.amount),
				borderColor: CHART_COLORS.PRIMARY,
				backgroundColor: CHART_COLORS.PRIMARY + '20',
				tension: 0.4
			}
		]
	};

	$: topProductsChartData = {
		labels: data.analytics.topProducts.slice(0, 5).map((p) => p.name),
		datasets: [
			{
				label: 'Sales',
				data: data.analytics.topProducts.slice(0, 5).map((p) => p.sales),
				backgroundColor: [
					CHART_COLORS.PRIMARY,
					CHART_COLORS.SUCCESS,
					CHART_COLORS.WARNING,
					CHART_COLORS.PURPLE,
					CHART_COLORS.TEAL
				]
			}
		]
	};

	$: categoryChartData = {
		labels: data.analytics.categoryBreakdown.map((c) => c.category),
		datasets: [
			{
				data: data.analytics.categoryBreakdown.map((c) => c.revenue),
				backgroundColor: [
					CHART_COLORS.PRIMARY,
					CHART_COLORS.SUCCESS,
					CHART_COLORS.WARNING,
					CHART_COLORS.DANGER,
					CHART_COLORS.PURPLE
				]
			}
		]
	};

	// Calculate stats
	$: totalRevenue = data.analytics.revenue.monthly.reduce((sum, m) => sum + m.amount, 0);
	$: avgMonthlyRevenue = totalRevenue / data.analytics.revenue.monthly.length;
	$: totalOrders = data.analytics.orderStatus.reduce((sum, s) => sum + s.count, 0);
</script>

<Container>
	<PageHeader
		title="Dashboard"
		description="Overview of your business metrics and recent activity"
	/>

	<!-- Stats Cards -->
	<Grid cols="grid-cols-1 md:grid-cols-2 lg:grid-cols-4" gap="gap-6" class="mb-8">
		<Card>
			<div class="flex items-center">
				<div class="flex-1">
					<p class="text-sm font-medium text-gray-600">Total Revenue</p>
					<p class="text-2xl font-bold text-gray-900">{formatCurrency(totalRevenue)}</p>
				</div>
				<div class="flex-shrink-0">
					<svg class="h-12 w-12 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
						/>
					</svg>
				</div>
			</div>
		</Card>

		<Card>
			<div class="flex items-center">
				<div class="flex-1">
					<p class="text-sm font-medium text-gray-600">Avg Monthly Revenue</p>
					<p class="text-2xl font-bold text-gray-900">{formatCurrency(avgMonthlyRevenue)}</p>
				</div>
				<div class="flex-shrink-0">
					<svg class="h-12 w-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
						/>
					</svg>
				</div>
			</div>
		</Card>

		<Card>
			<div class="flex items-center">
				<div class="flex-1">
					<p class="text-sm font-medium text-gray-600">Total Orders</p>
					<p class="text-2xl font-bold text-gray-900">{totalOrders}</p>
				</div>
				<div class="flex-shrink-0">
					<svg class="h-12 w-12 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
						/>
					</svg>
				</div>
			</div>
		</Card>

		<Card>
			<div class="flex items-center">
				<div class="flex-1">
					<p class="text-sm font-medium text-gray-600">Top Products</p>
					<p class="text-2xl font-bold text-gray-900">{data.analytics.topProducts.length}</p>
				</div>
				<div class="flex-shrink-0">
					<svg class="h-12 w-12 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
						/>
					</svg>
				</div>
			</div>
		</Card>
	</Grid>

	<!-- Charts -->
	<Grid cols="grid-cols-1 lg:grid-cols-2" gap="gap-6" class="mb-8">
		<Card>
			<h3 slot="header" class="text-lg font-semibold text-gray-900">Revenue Trend</h3>
			<LineChart data={revenueChartData} />
		</Card>

		<Card>
			<h3 slot="header" class="text-lg font-semibold text-gray-900">Top 5 Products</h3>
			<BarChart data={topProductsChartData} />
		</Card>

		<Card>
			<h3 slot="header" class="text-lg font-semibold text-gray-900">Category Breakdown</h3>
			<DoughnutChart data={categoryChartData} />
		</Card>

		<Card>
			<h3 slot="header" class="text-lg font-semibold text-gray-900">Order Status</h3>
			<div class="space-y-3">
				{#each data.analytics.orderStatus as status}
					<div class="flex items-center justify-between">
						<div class="flex items-center space-x-3">
							<Badge variant={status.status === 'delivered' ? 'success' : 'info'}>
								{status.status}
							</Badge>
							<span class="text-sm text-gray-600">{status.count} orders</span>
						</div>
						<span class="text-sm font-medium text-gray-900">{status.percentage}%</span>
					</div>
				{/each}
			</div>
		</Card>
	</Grid>

	<!-- Recent Activity -->
	<Grid cols="grid-cols-1 lg:grid-cols-2" gap="gap-6">
		<Card>
			<h3 slot="header" class="text-lg font-semibold text-gray-900">Recent Products</h3>
			<div class="space-y-3">
				{#each data.recentProducts as product}
					<div class="flex items-center justify-between">
						<div>
							<p class="text-sm font-medium text-gray-900">{product.name}</p>
							<p class="text-sm text-gray-500">{product.category}</p>
						</div>
						<Badge variant={product.status === 'active' ? 'success' : 'default'}>
							{formatCurrency(product.price)}
						</Badge>
					</div>
				{/each}
			</div>
		</Card>

		<Card>
			<h3 slot="header" class="text-lg font-semibold text-gray-900">Recent Orders</h3>
			<div class="space-y-3">
				{#each data.recentOrders as order}
					<div class="flex items-center justify-between">
						<div>
							<p class="text-sm font-medium text-gray-900">{order.orderNumber}</p>
							<p class="text-sm text-gray-500">{formatDate(order.createdAt)}</p>
						</div>
						<div class="text-right">
							<Badge
								variant={order.status === 'delivered'
									? 'green'
									: order.status === 'shipped'
										? 'yellow'
										: order.status === 'processing'
											? 'blue'
											: 'red'}
							>
								{order.status}
							</Badge>
							<p class="text-sm font-medium text-gray-900 mt-1">{formatCurrency(order.total)}</p>
						</div>
					</div>
				{/each}
			</div>
		</Card>
	</Grid>
</Container>
