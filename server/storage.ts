import { randomUUID } from "node:crypto";
import {
  subscriptions, aiCredits, userPremiumFeatures, stripeProcessedEvents,
  type Subscription, type InsertSubscription,
  type AiCredits, type UserPremiumFeature,
  type User, type InsertUser,
  type ContactMessage, type InsertContactMessage,
  type NewsletterSubscriber, type InsertNewsletterSubscriber,
  type LeadMagnetLead, type InsertLeadMagnetLead,
  type ChatConversation, type ChatMessage,
  type Testimonial, type InsertTestimonial,
  type BlogPost, type InsertBlogPost, type UpdateBlogPost,
  type ContentDraft, type InsertContentDraft, type UpdateContentDraft,
  type AuthorityItem, type InsertAuthorityItem, type UpdateAuthorityItem,
  type MarketplaceProduct, type InsertMarketplaceProduct, type UpdateMarketplaceProduct,
  type KnowledgeDocument, type InsertKnowledgeDoc, type UpdateKnowledgeDoc,
  type Consultation, type InsertConsultation, type UpdateConsultation,
  type Booking, type InsertBooking,
  type Order,
  type DigestReport,
  type OfferMappingOverride,
  type AuditLog, type InsertAuditLog,
  type AutomationJob, type InsertAutomationJob,
  type AutomationJobLog, type InsertAutomationJobLog,
  type RevenueRecoveryAction, type InsertRevenueRecoveryAction, type UpdateRevenueRecoveryAction,
  type ContentOpportunity, type InsertContentOpportunity, type UpdateContentOpportunity,
  type AutonomousAlert, type InsertAutonomousAlert, type UpdateAutonomousAlert,
  type GrowthExperiment, type InsertGrowthExperiment, type UpdateGrowthExperiment,
  type SourcePerformanceSnapshot, type InsertSourcePerformanceSnapshot,
  type FunnelLeakReport, type InsertFunnelLeakReport,
  type OfferPerformanceSnapshot, type InsertOfferPerformanceSnapshot,
  type ExecutionPolicy, type InsertExecutionPolicy, type UpdateExecutionPolicy,
  type AppliedChange, type InsertAppliedChange, type UpdateAppliedChange,
  type ExecutionQueueItem, type InsertExecutionQueueItem, type UpdateExecutionQueueItem,
  type RollbackEvent, type InsertRollbackEvent,
  type UserRole, type InsertUserRole,
  type ApprovalRequest, type InsertApprovalRequest,
  type AiExplanation, type InsertAiExplanation,
  type SystemHealthSnapshot, type InsertSystemHealthSnapshot,
  type QuarterlyStrategyReport, type InsertQuarterlyStrategyReport,
  type QaSentinelReport, type InsertQaSentinelReport,
  type RecoveryReport, type InsertRecoveryReport,
  type GrowthIntelligenceReport, type InsertGrowthIntelligenceReport,
  type GrowthRecommendation, type InsertGrowthRecommendation,
  type Experiment, type InsertExperiment,
  type ExperimentAssignment, type ExperimentEvent,
  type PersonalizationSegment, type InsertPersonalizationSegment,
  type PersonalizationProfile, type PersonalizationRule, type InsertPersonalizationRule,
  users, contactMessages, newsletterSubscribers, leadMagnetLeads, chatConversations, clickEvents, pageViews, homepageEvents, strategyFunnelEvents, type FunnelAnalyticsRequest, revenueIntelligenceEvents, type RevenueAnalyticsRequest, REVENUE_EARNING_EVENTS, searchIntelligenceEvents, type SearchIntelRequest, SEARCH_TRAFFIC_SOURCES, ORGANIC_SEARCH_SOURCES, testimonials, blogPosts, contentDrafts, authorityItems, marketplaceProducts, knowledgeDocuments, consultations, bookings, orders, digestReports, offerMappingOverrides, auditLogs, automationSettings,
  automationJobs, automationJobLogs, revenueRecoveryActions, contentOpportunities, autonomousAlerts,
  growthExperiments, sourcePerformanceSnapshots, funnelLeakReports, offerPerformanceSnapshots,
  executionPolicies, appliedChanges, executionQueue, rollbackEvents,
  userRoles, approvalRequests, aiExplanations, systemHealthSnapshots, quarterlyStrategyReports,
  qaSentinelReports, recoveryReports, growthIntelligenceReports, growthRecommendations,
  experiments, experimentAssignments, experimentEvents,
  personalizationSegments, personalizationProfiles, personalizationRules, personalizationEvents,
  revenueCommandReports, revenueAlerts,
  type RevenueCommandReport, type InsertRevenueCommandReport,
  type RevenueAlert, type InsertRevenueAlert,
  orchestratorMemory, orchestratorWorkflows, orchestratorAgentRuns,
  type OrchestratorMemory, type InsertOrchestratorMemory,
  type OrchestratorWorkflow, type InsertOrchestratorWorkflow,
  type OrchestratorAgentRun, type InsertOrchestratorAgentRun,
  neuralSignals, commandBusEvents, cognitiveStateSnapshots, executiveEscalations,
  globalHealthScores, insightStreamEntries, workflowDependencies,
  type NeuralSignal, type InsertNeuralSignal,
  type CommandBusEvent, type InsertCommandBusEvent,
  type CognitiveStateSnapshot, type InsertCognitiveStateSnapshot,
  type ExecutiveEscalation, type InsertExecutiveEscalation,
  type GlobalHealthScore, type InsertGlobalHealthScore,
  type InsightStreamEntry, type InsertInsightStreamEntry,
  type WorkflowDependency, type InsertWorkflowDependency,
  meshAgents, meshMissions, meshTasks, meshCommunications,
  meshQueue, meshTopologySnapshots, meshWorkerMemory, meshAuditLogs,
  type MeshAgent, type InsertMeshAgent,
  type MeshMission, type InsertMeshMission,
  type MeshTask, type InsertMeshTask,
  type MeshCommunication, type InsertMeshCommunication,
  type MeshQueueItem, type InsertMeshQueueItem,
  type MeshTopologySnapshot, type InsertMeshTopologySnapshot,
  type MeshWorkerMemory, type InsertMeshWorkerMemory,
  type MeshAuditLog, type InsertMeshAuditLog,
  founderIntelReports, founderDecisionItems,
  type FounderIntelReport, type InsertFounderIntelReport,
  type FounderDecisionItem, type InsertFounderDecisionItem,
  revenueIntelReports, revenueInsights,
  type RevenueIntelReport, type InsertRevenueIntelReport,
  type RevenueInsight, type InsertRevenueInsight,
  growthAutoOpportunities, growthAutoCampaigns, growthAutoReports,
  type GrowthAutoOpportunity, type InsertGrowthAutoOpportunity,
  type GrowthAutoCampaign, type InsertGrowthAutoCampaign,
  type GrowthAutoReport, type InsertGrowthAutoReport,
  cognitiveDecisions, cognitiveBriefings, cognitiveConflicts,
  type CognitiveDecision, type InsertCognitiveDecision,
  type CognitiveBriefing, type InsertCognitiveBriefing,
  type CognitiveConflict, type InsertCognitiveConflict,
  campaigns, campaignAssets, CAMPAIGN_ASSET_KEYS,
  type Campaign, type CampaignAsset, type CampaignWithAssets,
  type CreateCampaignInput, type UpdateCampaignAssetInput, type CampaignAssetKey,
  type UpdateCampaignInput,
} from "@shared/schema";
import type { CognitiveSignal } from "@shared/types/cognitive";
import type { FunnelAnalyticsSummary, FunnelStage, FunnelConversion, FunnelPeriodBucket, FunnelStageKey } from "@shared/types/funnel";
import type { RevenueIntelSummary, RevenueBreakdownItem, RevenueTrendBucket, RevenueFunnelStage } from "@shared/types/revenue";
import type { SearchIntelSummary, TrafficSourceBreakdownItem, SearchTopItem, ContentAuthorityItem, SearchTrendBucket } from "@shared/types/searchIntel";
// Phase 72.4R — Search Console snapshots, SEO audits, Core Web Vitals
import type {
  GscRunInfo, GscWindowTotals, QueryIntelligence, QueryIntelItem,
  LandingPageIntelligence, LandingPageIntelItem, StructuredDataSummary, MetadataAuditSummary,
  IndexabilitySummary, IndexabilityCheckItem, WebVitalsSummary, WebVitalsMetricSummary,
  OrganicRevenueSummary, OrganicPageOutcome, AuditRunInfo, SchemaAuditPageItem,
  MetadataPageItem, DuplicateMetaItem, SchemaCoverageItem,
} from "@shared/types/searchIntel";
import {
  gscQueryDaily, gscPageDaily, gscDimensionDaily, gscQueryPages, gscSyncRuns,
  seoAuditRuns, seoPageAudits, seoSchemaAudits, seoIndexabilityAudits, webVitalsEvents,
  WEB_VITALS_THRESHOLDS, GSC_SYNC_MAX_DAYS,
  type WebVitalsRequest, type GscSyncRun, type WebVitalsMetric,
} from "@shared/schema";

// ── Phase 72.4R storage I/O shapes ──────────────────────────────────────────
export interface GscQueryUpsertRow { date: string; query: string; clicks: number; impressions: number; ctr: number; position: number; }
export interface GscPageUpsertRow { date: string; page: string; clicks: number; impressions: number; ctr: number; position: number; }
export interface GscDimensionUpsertRow { date: string; dimension: string; key: string; clicks: number; impressions: number; ctr: number; position: number; }
export interface GscQueryPageUpsertRow { query: string; page: string; clicks: number; impressions: number; }
export interface GscSyncRunPatch {
  status: string;
  startDate?: string | null; endDate?: string | null;
  queryRows?: number; pageRows?: number; dimensionRows?: number; queryPageRows?: number;
  errorText?: string | null; detail?: Record<string, unknown> | null;
}
export interface SeoAuditRunPatch {
  status: string; pagesAudited?: number; issuesFound?: number;
  errorText?: string | null; detail?: Record<string, unknown> | null;
}
export interface SearchConsoleStatusData {
  lastRun: GscRunInfo | null;
  lastSuccessfulSyncAt: string | null;
  dataThrough: string | null;
  totalQueryRows: number;
  totalPageRows: number;
  recentRuns: GscRunInfo[];
}
export interface SeoPageAuditInsertRow {
  path: string; httpStatus: number;
  title: string | null; titleLength: number;
  metaDescription: string | null; descriptionLength: number;
  canonical: string | null; canonicalOk: boolean | null;
  robotsMeta: string | null; noindex: boolean;
  ogTitle: string | null; ogDescription: string | null; ogImage: string | null;
  twitterTitle: string | null; twitterDescription: string | null; twitterImage: string | null;
  issues: string[];
}
export interface SeoSchemaAuditInsertRow {
  path: string; schemaType: string; expected: boolean; present: boolean;
  valid: boolean | null; issues: string[];
}
export interface SeoIndexabilityInsertRow {
  kind: string; url: string; ok: boolean; httpStatus: number | null; detail: string | null;
}

function chunkRows<T>(rows: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < rows.length; i += size) out.push(rows.slice(i, i + size));
  return out;
}

function clampWindowDays(days: number): number {
  return Math.max(1, Math.min(GSC_SYNC_MAX_DAYS, Math.floor(days)));
}
import { db } from "./db";
import { and, asc, count, desc, eq, getTableColumns, gte, inArray, isNull, lte, ne, or, sql } from "drizzle-orm";

// Phase 69 — light chat row (excludes the fat `messages` jsonb column).
// Analytics/digest/growth paths never need full transcripts; excluding
// `messages` keeps whole-table aggregation reads memory-safe.
const { messages: _chatMessagesCol, ...chatConversationLiteColumns } = getTableColumns(chatConversations);
export type ChatConversationLite = Omit<ChatConversation, "messages">;

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Phase 68A — customer accounts + billing + AI credits
  getUserByEmail(email: string): Promise<User | undefined>;
  createCustomer(email: string, passwordHash: string): Promise<User>;
  setUserStripeCustomerId(userId: string, stripeCustomerId: string): Promise<void>;
  setUserPremiumTier(userId: string, tier: string): Promise<void>;
  upsertSubscription(sub: InsertSubscription): Promise<Subscription>;
  getSubscriptionByStripeId(stripeSubscriptionId: string): Promise<Subscription | undefined>;
  getActiveSubscriptionForUser(userId: string): Promise<Subscription | undefined>;
  listSubscriptionsByStatus(statuses: string[]): Promise<Subscription[]>;
  ensureAiCredits(userId: string, monthlyAllotment: number): Promise<AiCredits>;
  getAiCredits(userId: string): Promise<AiCredits | undefined>;
  consumeAiCredit(userId: string, cost: number): Promise<AiCredits | null>;
  refundAiCredit(userId: string, cost: number): Promise<void>;
  setAiCreditAllotment(userId: string, monthlyAllotment: number, resetBalance: boolean): Promise<AiCredits>;
  listAiCreditAccounts(dueBefore?: Date): Promise<AiCredits[]>;
  setPremiumFeatures(userId: string, featureKeys: string[], source: string): Promise<void>;
  getPremiumFeatures(userId: string): Promise<UserPremiumFeature[]>;
  // Phase 72.7 — Stripe webhook event-level idempotency (lease-based, fenced claim / result / release)
  claimStripeWebhookEvent(eventId: string, eventType: string, livemode: boolean): Promise<{ status: "claimed" | "duplicate" | "in_flight"; token?: string }>;
  markStripeWebhookEventResult(eventId: string, result: string, token?: string): Promise<boolean>;
  releaseStripeWebhookEvent(eventId: string): Promise<void>;
  applyPlanCreditsWithGrant(userId: string, monthlyAllotment: number, grantKey: string, livemode: boolean): Promise<boolean>;
  upsertSubscriptionIfNewer(sub: InsertSubscription): Promise<boolean>;
  getEligibleReplacementSubscriptionForUser(userId: string, excludedSubId?: string): Promise<Subscription | undefined>;
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  getContactMessages(limit?: number): Promise<ContactMessage[]>;
  getContactMessageById(id: number): Promise<ContactMessage | undefined>;
  replyContactMessage(id: number): Promise<ContactMessage | undefined>;
  createNewsletterSubscriber(subscriber: InsertNewsletterSubscriber): Promise<NewsletterSubscriber>;
  getNewsletterSubscribers(limit?: number): Promise<NewsletterSubscriber[]>;
  createLeadMagnetLead(lead: InsertLeadMagnetLead): Promise<LeadMagnetLead>;
  getLeadMagnetLeadByEmail(email: string): Promise<LeadMagnetLead | undefined>;
  updateLeadMagnetLeadSource(id: number, source: string): Promise<LeadMagnetLead>;
  getLeadMagnetLeads(limit?: number): Promise<LeadMagnetLead[]>;
  getOrCreateChatSession(sessionId: string): Promise<ChatConversation>;
  appendChatMessage(sessionId: string, message: ChatMessage): Promise<void>;
  updateChatLead(sessionId: string, name?: string, email?: string): Promise<void>;
  getChatConversation(sessionId: string): Promise<ChatConversation | undefined>;
  getAllChatConversations(temperature?: string, limit?: number): Promise<ChatConversation[]>;
  getChatConversationsLite(opts?: { limit?: number; since?: Date }): Promise<ChatConversationLite[]>;
  getChatTotals(): Promise<{ total: number; last7d: number; leadsTotal: number; leads7d: number }>;
  getCaptureTotals(): Promise<{
    contacts: { total: number; last7d: number; last24h: number; unreplied: number };
    subscribers: { total: number; last7d: number; last24h: number };
  }>;
  updateChatIntelligence(sessionId: string, data: Partial<ChatConversation>): Promise<void>;
  getChatSession(sessionId: string): Promise<ChatConversation | undefined>;
  updateChatSummary(sessionId: string, data: {
    sessionSummary?: string;
    leadQuality?: string;
    recommendedFollowup?: string;
    ctaShown?: string;
    conversionOutcome?: string;
  }): Promise<void>;
  markLeadConverted(sessionId: string): Promise<void>;
  recordPageView(page: string): Promise<void>;
  getPageViews(days?: number): Promise<{ createdAt: Date; page: string }[]>;
  getVisitTotals(): Promise<{ total: number; last7d: number; last24h: number }>;
  recordClick(product: string, label: string): Promise<void>;
  getClickStats(): Promise<{ product: string; label: string; count: number }[]>;
  recordHomepageEvent(event: string, metadata?: Record<string, unknown> | null): Promise<void>;
  getHomepageAnalyticsSummary(): Promise<{
    totals: { allTime: number; last7d: number; last24h: number };
    byEvent: { event: string; allTime: number; last7d: number; last24h: number }[];
    generatedAt: string;
  }>;
  recordFunnelEvent(input: FunnelAnalyticsRequest): Promise<void>;
  getFunnelAnalyticsSummary(): Promise<FunnelAnalyticsSummary>;
  recordRevenueIntelEvent(input: RevenueAnalyticsRequest): Promise<{ inserted: boolean }>;
  getRevenueIntelSummary(): Promise<RevenueIntelSummary>;
  recordSearchIntelEvent(input: SearchIntelRequest): Promise<{ inserted: boolean }>;
  getSearchIntelSummary(): Promise<SearchIntelSummary>;
  // Phase 72.4R — Search Console snapshots
  /** Returns null when another 'running' sync holds the DB-enforced single-run slot. */
  createGscSyncRun(input: { source: string; daysRequested: number | null }): Promise<number | null>;
  /** Compare-and-set completion: false means a stale/reaped run may not overwrite its terminal status. */
  finishGscSyncRun(id: number, patch: GscSyncRunPatch): Promise<boolean>;
  hasActiveGscSyncRun(): Promise<boolean>;
  upsertGscQueryRows(rows: GscQueryUpsertRow[]): Promise<number>;
  upsertGscPageRows(rows: GscPageUpsertRow[]): Promise<number>;
  upsertGscDimensionRows(rows: GscDimensionUpsertRow[]): Promise<number>;
  upsertGscQueryPages(rows: GscQueryPageUpsertRow[], windowStart: string | null, windowEnd: string | null): Promise<number>;
  getSearchConsoleStatusData(): Promise<SearchConsoleStatusData>;
  getGscWindowTotals(windowDays: number): Promise<{ current: GscWindowTotals; previous: GscWindowTotals; windowDays: number } | null>;
  getQueryIntelligence(windowDays: number): Promise<QueryIntelligence | null>;
  getLandingPageIntelligence(windowDays: number): Promise<LandingPageIntelligence | null>;
  // Phase 72.4R — SEO audits
  createSeoAuditRun(): Promise<number>;
  finishSeoAuditRun(id: number, patch: SeoAuditRunPatch): Promise<void>;
  insertSeoPageAudits(runId: number, rows: SeoPageAuditInsertRow[]): Promise<void>;
  insertSeoSchemaAudits(runId: number, rows: SeoSchemaAuditInsertRow[]): Promise<void>;
  insertSeoIndexabilityAudits(runId: number, rows: SeoIndexabilityInsertRow[]): Promise<void>;
  getRecentAuditRuns(limit?: number): Promise<AuditRunInfo[]>;
  getStructuredDataSummary(): Promise<StructuredDataSummary | null>;
  getMetadataAuditSummary(): Promise<MetadataAuditSummary | null>;
  getIndexabilitySummary(): Promise<IndexabilitySummary | null>;
  // Phase 72.4R — Core Web Vitals + organic revenue
  recordWebVitals(input: WebVitalsRequest): Promise<void>;
  getWebVitalsSummary(windowDays: number): Promise<WebVitalsSummary>;
  getOrganicRevenueSummary(): Promise<OrganicRevenueSummary>;
  getTestimonials(all?: boolean): Promise<Testimonial[]>;
  getLatestApprovedTestimonials(limit?: number): Promise<Testimonial[]>;
  createTestimonial(t: InsertTestimonial): Promise<Testimonial>;
  deleteTestimonial(id: number): Promise<void>;
  toggleTestimonialApproval(id: number): Promise<Testimonial | undefined>;
  getContentDrafts(status?: string): Promise<ContentDraft[]>;
  getContentDraft(id: number): Promise<ContentDraft | undefined>;
  createContentDraft(draft: InsertContentDraft): Promise<ContentDraft>;
  updateContentDraft(id: number, updates: UpdateContentDraft): Promise<ContentDraft | undefined>;
  setContentDraftStatus(id: number, status: string, publishedPostId?: number): Promise<ContentDraft | undefined>;
  transitionContentDraftStatus(id: number, from: string[], to: string): Promise<ContentDraft | undefined>;
  deleteContentDraft(id: number): Promise<void>;
  getAuthorityItems(publishedOnly?: boolean): Promise<AuthorityItem[]>;
  getAuthorityItem(id: number): Promise<AuthorityItem | undefined>;
  createAuthorityItem(item: InsertAuthorityItem): Promise<AuthorityItem>;
  updateAuthorityItem(id: number, updates: UpdateAuthorityItem): Promise<AuthorityItem | undefined>;
  deleteAuthorityItem(id: number): Promise<void>;
  getMarketplaceProducts(publishedOnly?: boolean): Promise<MarketplaceProduct[]>;
  getMarketplaceProduct(id: number): Promise<MarketplaceProduct | undefined>;
  getMarketplaceProductBySlug(slug: string): Promise<MarketplaceProduct | undefined>;
  createMarketplaceProduct(product: InsertMarketplaceProduct): Promise<MarketplaceProduct>;
  updateMarketplaceProduct(id: number, updates: UpdateMarketplaceProduct): Promise<MarketplaceProduct | undefined>;
  deleteMarketplaceProduct(id: number): Promise<void>;
  setOrderFulfillment(stripeSessionId: string, fulfillmentStatus: string): Promise<Order | undefined>;
  getBlogPosts(publishedOnly?: boolean): Promise<BlogPost[]>;
  getLatestPublishedBlogPosts(
    limit?: number
  ): Promise<Array<Pick<BlogPost, "id" | "title" | "slug" | "excerpt" | "category" | "createdAt">>>;
  getBlogPost(id: number): Promise<BlogPost | undefined>;
  getBlogPostBySlug(slug: string): Promise<BlogPost | undefined>;
  createBlogPost(post: InsertBlogPost): Promise<BlogPost>;
  updateBlogPost(id: number, updates: UpdateBlogPost): Promise<BlogPost | undefined>;
  deleteBlogPost(id: number): Promise<void>;
  toggleBlogPostPublished(id: number): Promise<BlogPost | undefined>;
  // Phase 72 — Content Distribution Engine (Campaigns)
  createCampaignFromBlog(input: CreateCampaignInput): Promise<CampaignWithAssets>;
  listCampaigns(): Promise<CampaignWithAssets[]>;
  getCampaign(id: number): Promise<CampaignWithAssets | undefined>;
  updateCampaign(id: number, updates: UpdateCampaignInput): Promise<Campaign | undefined>;
  updateCampaignAsset(campaignId: number, assetKey: CampaignAssetKey, updates: UpdateCampaignAssetInput): Promise<CampaignAsset | undefined>;
  duplicateCampaign(id: number): Promise<CampaignWithAssets | undefined>;
  deleteCampaign(id: number): Promise<void>;
  // Phase 35 — Knowledge Base
  getKnowledgeDocs(publishedOnly?: boolean): Promise<KnowledgeDocument[]>;
  getPublishedKnowledgeByIntent(intent?: string | null): Promise<KnowledgeDocument[]>;
  createKnowledgeDoc(doc: InsertKnowledgeDoc): Promise<KnowledgeDocument>;
  updateKnowledgeDoc(id: number, updates: UpdateKnowledgeDoc): Promise<KnowledgeDocument | undefined>;
  deleteKnowledgeDoc(id: number): Promise<void>;
  toggleKnowledgeDocPublished(id: number): Promise<KnowledgeDocument | undefined>;
  // Phase 40 — CRM Pipeline
  updateLeadPipelineStage(sessionId: string, stage: string, note?: string, wonValue?: number, lostReason?: string, followupDueDate?: Date | null): Promise<void>;
  getLeadsByPipelineStage(stage?: string): Promise<ChatConversation[]>;
  // Phase 36 — Consultations
  getConsultations(activeOnly?: boolean): Promise<Consultation[]>;
  getConsultation(id: number): Promise<Consultation | undefined>;
  createConsultation(data: InsertConsultation): Promise<Consultation>;
  updateConsultation(id: number, data: UpdateConsultation): Promise<Consultation | undefined>;
  deleteConsultation(id: number): Promise<void>;
  toggleConsultationActive(id: number): Promise<Consultation | undefined>;
  seedDefaultConsultations(): Promise<void>;
  // Phase 36 — Bookings
  createBooking(data: InsertBooking): Promise<Booking>;
  createBookingIdempotent(data: InsertBooking): Promise<{ booking: Booking; existing: boolean }>;
  getAllBookings(limit?: number): Promise<(Booking & { consultationTitle?: string })[]>;
  updateBookingStatus(id: number, status: string): Promise<Booking | undefined>;
  deleteBooking(id: number): Promise<void>;
  // Phase 37 — Orders
  createOrder(data: any): Promise<Order>;
  getOrderById(id: number): Promise<Order | undefined>;
  getOrderByStripeSession(stripeSessionId: string): Promise<Order | undefined>;
  getOrderByStripePaymentIntent(stripePaymentIntentId: string): Promise<Order | undefined>;
  updateOrderStatus(stripeSessionId: string, status: string, extra?: any): Promise<Order | undefined>;
  reconcileOneTimeOrderCompletion(stripeSessionId: string, fullyRefunded: boolean, extra: any): Promise<Order | undefined>;
  refundOrderByPaymentIntent(stripePaymentIntentId: string): Promise<Order | undefined>;
  getAllOrders(limit?: number): Promise<Order[]>;
  getOrdersSince(since: Date): Promise<Order[]>;
  getOrderStats(): Promise<{ total: number; paid: number; revenue: number; abandoned: number }>;
  // Phase 45 — Reliability & Audit Layer
  createAuditLog(entry: Omit<InsertAuditLog, "actorLabel"> & { actorLabel?: string }): Promise<AuditLog>;
  getAuditLogs(limit?: number): Promise<AuditLog[]>;
  getSystemHealthSummary(): Promise<{ lastLeadAt: Date | null; lastDigestAt: Date | null; totalLeads: number; totalPaidOrders: number; totalAuditActions: number }>;

  // Phase 44 — Revenue Attribution Dashboard
  getRevenueAttributionData(): Promise<{
    monthlySeries: { month: string; stripeRevenue: number; wonRevenue: number; total: number }[];
    byOffer: { name: string; revenue: number; count: number; avgValue: number }[];
    byIntent: { intent: string; revenue: number; count: number }[];
    bySource: { source: string; revenue: number; count: number }[];
    topPaths: { intent: string; offer: string; revenue: number; count: number }[];
    totals: { stripeRevenue: number; wonRevenue: number; combinedRevenue: number; paidOrders: number; wonDeals: number; avgOrderValue: number };
  }>;
  // Phase 43 — Offer Recommendation Optimization
  getOfferMappingOverrides(): Promise<OfferMappingOverride[]>;
  setOfferMappingOverride(intent: string, offer: string): Promise<OfferMappingOverride>;
  removeOfferMappingOverride(intent: string): Promise<void>;
  toggleOfferMappingOverride(intent: string, isActive: boolean): Promise<void>;
  getOfferOptimizerData(): Promise<{
    perOffer: Record<string, { recommended: number; accepted: number; acceptanceRate: number; intents: string[] }>;
    perIntent: Record<string, { recommended: number; accepted: number; acceptanceRate: number; topOffer: string | null; currentMapping: string | null; suggestedOffer: string | null }>;
  }>;
  // Phase 42 — Follow-Up Automation
  markFollowupSent(sessionId: string, newDueDate: Date): Promise<void>;
  getReminderQueue(): Promise<{ overdue: ChatConversationLite[]; silentHot: ChatConversationLite[] }>;
  // Phase 41 — Conversion Analytics
  markOfferAccepted(sessionId: string, offerSlug: string, source: string): Promise<void>;
  getConversionFunnel(): Promise<{
    totalSessions: number; withIntent: number; emailCaptured: number;
    qualified: number; booked: number; paidOrders: number;
    stages: { name: string; count: number; rate: number }[];
  }>;
  getConversionAnalytics(): Promise<{
    byIntent: Record<string, { total: number; qualified: number; qualifiedRate: number; booked: number; bookedRate: number; won: number; wonRate: number; offered: number; accepted: number; offerAcceptanceRate: number }>;
    offerAcceptance: Record<string, { timesRecommended: number; timesAccepted: number; acceptanceRate: number; bySource: Record<string, number> }>;
    byConsultation: Record<string, { title: string; total: number; confirmed: number; confirmRate: number }>;
  }>;
  getUrgencyDashboard(): Promise<{
    overdueHotLeads: number; newQualifiedLeads: number; pendingBookings: number;
    paidOrdersToday: number; unrepliedContacts: number; topRecommendedOffer: string | null;
  }>;
  // Phase 39 — Digest + Intelligence
  saveDigestReport(data: {
    weekStart: Date; weekEnd: Date; narrative: string;
    topIntents: any; hotLeadsCount: number; qualifiedCount: number;
    bookedCount: number; wonValue: number; followupsDue: number;
    unansweredHotLeads: number; topRecommendedOffer: string | null;
    knowledgeBackedChats: number; supportPatterns: string | null;
    contentOpportunities: string | null; conversionByIntent: any;
  }): Promise<DigestReport>;
  getLatestDigest(): Promise<DigestReport | null>;
  getAllDigests(limit?: number): Promise<DigestReport[]>;
  getDashboardIntelligence(): Promise<{
    qualifiedCount: number;
    bookedThisWeek: number;
    wonThisMonth: number;
    overdueFollowups: number;
    topRecommendedOffer: string | null;
    knowledgeBackedChats: number;
    conversionByIntent: Record<string, { total: number; won: number; rate: number }>;
    overdueLeads: { sessionId: string; leadName: string | null; leadEmail: string | null; intent: string | null; followupDueDate: Date | null }[];
  }>;
  getDashboardSummary(): Promise<{
    leads: { total: number; emailCaptured: number; hot: number; qualified: number; bookedThisWeek: number; wonThisMonth: number };
    revenue: { totalPaid: number; paidOrders: number; avgOrderValue: number; abandoned: number };
    engagement: { newsletterSubscribers: number; contactForms: number; unrepliedContacts: number; pendingBookings: number };
    topIntent: string | null;
    topRecommendedOffer: string | null;
    generatedAt: string;
  }>;
  getAutomationSetting(key: string): Promise<string | null>;
  setAutomationSetting(key: string, value: string): Promise<void>;

  // Phase 49 — Automation Jobs
  getAutomationJob(jobKey: string): Promise<AutomationJob | null>;
  getAutomationJobs(): Promise<AutomationJob[]>;
  upsertAutomationJob(jobKey: string, patch: Partial<InsertAutomationJob>): Promise<AutomationJob>;
  createAutomationJobLog(input: InsertAutomationJobLog): Promise<void>;
  getAutomationJobLogs(jobKey: string, limit?: number): Promise<AutomationJobLog[]>;

  // Phase 53 — QA Sentinel reports
  createQaSentinelReport(input: InsertQaSentinelReport): Promise<QaSentinelReport>;
  getLatestQaSentinelReport(): Promise<QaSentinelReport | null>;
  getQaSentinelReports(limit?: number): Promise<QaSentinelReport[]>;

  // Phase 54 — Recovery reports
  createRecoveryReport(input: InsertRecoveryReport): Promise<RecoveryReport>;
  getLatestRecoveryReport(): Promise<RecoveryReport | null>;
  getRecoveryReports(limit?: number): Promise<RecoveryReport[]>;

  // Phase 56 — Growth Intelligence
  createGrowthReport(input: InsertGrowthIntelligenceReport): Promise<GrowthIntelligenceReport>;
  getLatestGrowthReport(): Promise<GrowthIntelligenceReport | null>;
  getGrowthReports(limit?: number): Promise<GrowthIntelligenceReport[]>;
  createGrowthRecommendation(input: InsertGrowthRecommendation): Promise<GrowthRecommendation>;
  listGrowthRecommendations(status?: string, limit?: number): Promise<GrowthRecommendation[]>;
  getGrowthRecommendation(id: number): Promise<GrowthRecommendation | null>;
  updateGrowthRecommendationStatus(
    id: number,
    status: "approved" | "rejected" | "applied" | "pending",
    decidedBy: string,
    notes?: string
  ): Promise<GrowthRecommendation>;

  // Phase 57 — Experiment Orchestrator
  createExperiment(input: InsertExperiment): Promise<Experiment>;
  getExperiment(id: number): Promise<Experiment | null>;
  getExperimentByKey(key: string): Promise<Experiment | null>;
  listExperiments(status?: string, limit?: number): Promise<Experiment[]>;
  updateExperiment(id: number, patch: Partial<Experiment>): Promise<Experiment>;
  getOrCreateExperimentAssignment(experimentId: number, subjectKey: string, variantKey: string): Promise<ExperimentAssignment>;
  getExperimentAssignment(experimentId: number, subjectKey: string): Promise<ExperimentAssignment | null>;
  recordExperimentEvent(experimentId: number, variantKey: string, subjectKey: string, eventType: string, value?: number | null): Promise<void>;
  getExperimentVariantStats(experimentId: number): Promise<Array<{ variantKey: string; assignments: number; conversions: number; revenueCents: number }>>;

  // Phase 58 — Personalization Engine
  listPersonalizationSegments(): Promise<PersonalizationSegment[]>;
  upsertPersonalizationSegment(input: InsertPersonalizationSegment): Promise<PersonalizationSegment>;
  getPersonalizationProfile(subjectKey: string): Promise<PersonalizationProfile | null>;
  upsertPersonalizationProfile(input: { subjectKey: string; segmentKey: string; behavioralScore: number; intent: string; funnelStage: string; signals: Record<string, any> }): Promise<PersonalizationProfile>;
  listPersonalizationRules(status?: string, surface?: string): Promise<PersonalizationRule[]>;
  getPersonalizationRule(id: number): Promise<PersonalizationRule | null>;
  findActivePersonalizationRule(surface: string, segmentKey: string): Promise<PersonalizationRule | null>;
  createPersonalizationRule(input: InsertPersonalizationRule): Promise<PersonalizationRule>;
  updatePersonalizationRule(id: number, patch: Partial<PersonalizationRule>): Promise<PersonalizationRule>;
  deactivateOtherPersonalizationRules(surface: string, segmentKey: string, exceptId: number): Promise<void>;
  recordPersonalizationEvent(input: { subjectKey: string; segmentKey: string; surface: string; ruleId: number | null; eventType: string; value: number | null }): Promise<void>;
  getPersonalizationEventStats(surface?: string): Promise<Array<{ surface: string; segmentKey: string; views: number; clicks: number; conversions: number; ctr: number; cvr: number; revenueCents: number }>>;
  getPersonalizationProfileCounts(): Promise<Array<{ segmentKey: string; count: number; avgScore: number }>>;

  // Phase 59 — Revenue Command Center
  listRecentOrders(windowDays: number): Promise<Order[]>;
  createRevenueCommandReport(input: InsertRevenueCommandReport): Promise<RevenueCommandReport>;
  getLatestRevenueCommandReport(): Promise<RevenueCommandReport | null>;
  listRevenueAlerts(status?: string, limit?: number): Promise<RevenueAlert[]>;
  createRevenueAlert(input: InsertRevenueAlert): Promise<RevenueAlert | null>;
  acknowledgeRevenueAlert(id: number, ackedBy: string): Promise<RevenueAlert>;

  // Phase 60 — Orchestrator
  upsertOrchestratorMemory(input: InsertOrchestratorMemory): Promise<OrchestratorMemory>;
  listOrchestratorMemory(scope?: string, limit?: number): Promise<OrchestratorMemory[]>;
  createOrchestratorWorkflow(input: InsertOrchestratorWorkflow): Promise<OrchestratorWorkflow>;
  getOrchestratorWorkflow(id: number): Promise<OrchestratorWorkflow | null>;
  updateOrchestratorWorkflow(id: number, patch: Partial<OrchestratorWorkflow>): Promise<OrchestratorWorkflow>;
  claimOrchestratorWorkflow(id: number, attemptCount: number): Promise<OrchestratorWorkflow | null>;
  listOrchestratorWorkflows(status?: string, limit?: number): Promise<OrchestratorWorkflow[]>;
  listQueuedOrchestratorWorkflows(limit?: number): Promise<OrchestratorWorkflow[]>;
  findRecentCompletedWorkflow(workflowKey: string, withinMinutes: number): Promise<OrchestratorWorkflow | null>;
  createOrchestratorAgentRun(input: InsertOrchestratorAgentRun): Promise<OrchestratorAgentRun>;
  listOrchestratorAgentRuns(workflowId: number): Promise<OrchestratorAgentRun[]>;
  getOrchestratorStats(): Promise<{ queued: number; running: number; pendingApproval: number; succeeded24h: number; failed24h: number; blocked24h: number }>;

  // Phase 61 — Neural Command Grid
  createNeuralSignal(input: InsertNeuralSignal): Promise<NeuralSignal | null>;
  listNeuralSignals(opts?: { severity?: string; status?: string; limit?: number }): Promise<NeuralSignal[]>;
  updateNeuralSignalStatus(id: number, status: string): Promise<void>;
  createCommandBusEvent(input: InsertCommandBusEvent): Promise<CommandBusEvent>;
  listCommandBusEvents(limit?: number): Promise<CommandBusEvent[]>;
  createCognitiveStateSnapshot(input: InsertCognitiveStateSnapshot): Promise<CognitiveStateSnapshot>;
  getLatestCognitiveStateSnapshot(): Promise<CognitiveStateSnapshot | null>;
  createExecutiveEscalation(input: InsertExecutiveEscalation): Promise<ExecutiveEscalation | null>;
  listExecutiveEscalations(status?: string, limit?: number): Promise<ExecutiveEscalation[]>;
  resolveExecutiveEscalation(id: number, by: string): Promise<ExecutiveEscalation>;
  createGlobalHealthScore(input: InsertGlobalHealthScore): Promise<GlobalHealthScore>;
  listLatestGlobalHealthScores(): Promise<GlobalHealthScore[]>;
  createInsightStreamEntry(input: InsertInsightStreamEntry): Promise<InsightStreamEntry>;
  listInsightStreamEntries(limit?: number): Promise<InsightStreamEntry[]>;
  createWorkflowDependency(input: InsertWorkflowDependency): Promise<WorkflowDependency | null>;
  listWorkflowDependencies(): Promise<WorkflowDependency[]>;

  // Phase 62 — Autonomous Execution Mesh
  upsertMeshAgent(input: InsertMeshAgent): Promise<MeshAgent>;
  listMeshAgents(status?: string): Promise<MeshAgent[]>;
  getMeshAgentByKey(agentKey: string): Promise<MeshAgent | null>;
  heartbeatMeshAgent(agentKey: string, status?: string): Promise<void>;
  recordMeshAgentRun(agentKey: string, success: boolean, latencyMs: number): Promise<void>;
  createMeshMission(input: InsertMeshMission): Promise<MeshMission>;
  listMeshMissions(status?: string, limit?: number): Promise<MeshMission[]>;
  getMeshMission(id: number): Promise<MeshMission | null>;
  updateMeshMission(id: number, patch: Partial<MeshMission>): Promise<MeshMission>;
  claimMeshMission(id: number): Promise<MeshMission | null>;
  createMeshTask(input: InsertMeshTask): Promise<MeshTask>;
  listMeshTasks(missionId?: number, limit?: number): Promise<MeshTask[]>;
  updateMeshTask(id: number, patch: Partial<MeshTask>): Promise<MeshTask>;
  createMeshCommunication(input: InsertMeshCommunication): Promise<MeshCommunication>;
  listMeshCommunications(limit?: number): Promise<MeshCommunication[]>;
  enqueueMeshMission(input: InsertMeshQueueItem): Promise<MeshQueueItem | null>;
  lockMeshQueueItem(workerId: string, ttlMs: number): Promise<MeshQueueItem | null>;
  releaseMeshQueueItem(id: number, status: string): Promise<void>;
  listMeshQueue(status?: string, limit?: number): Promise<MeshQueueItem[]>;
  createMeshTopologySnapshot(input: InsertMeshTopologySnapshot): Promise<MeshTopologySnapshot>;
  getLatestMeshTopologySnapshot(): Promise<MeshTopologySnapshot | null>;
  writeMeshWorkerMemory(input: InsertMeshWorkerMemory): Promise<MeshWorkerMemory>;
  readMeshWorkerMemory(agentKey: string, memoryScope?: string): Promise<MeshWorkerMemory[]>;
  createMeshAuditLog(input: InsertMeshAuditLog): Promise<MeshAuditLog>;
  listMeshAuditLogs(missionId?: number, limit?: number): Promise<MeshAuditLog[]>;
  getMeshStats(): Promise<{ idleAgents: number; busyAgents: number; queuedMissions: number; runningMissions: number; failedMissions24h: number; completedMissions24h: number }>;

  // Phase 49 — Revenue Recovery
  getRevenueRecoveryActions(limit?: number): Promise<RevenueRecoveryAction[]>;
  createRevenueRecoveryAction(input: InsertRevenueRecoveryAction): Promise<RevenueRecoveryAction>;
  updateRevenueRecoveryAction(id: number, patch: UpdateRevenueRecoveryAction): Promise<RevenueRecoveryAction | undefined>;
  listAcceptedButUnpaidSessions(): Promise<any[]>;
  listAbandonedCheckoutOrders(hoursSinceCreated?: number): Promise<any[]>;
  listStaleFulfillmentOrders(hoursStale?: number): Promise<any[]>;

  // Phase 49 — Content Opportunities
  getContentOpportunities(limit?: number): Promise<ContentOpportunity[]>;
  createContentOpportunity(input: InsertContentOpportunity): Promise<ContentOpportunity>;
  updateContentOpportunity(id: number, patch: UpdateContentOpportunity): Promise<ContentOpportunity | undefined>;

  // Phase 49 — Executive Digests
  getLatestDigestByType(reportType: string): Promise<any | undefined>;
  createDigestReportTyped(input: any): Promise<any>;

  // Phase 49 — Autonomous Alerts
  getAutonomousAlerts(limit?: number): Promise<AutonomousAlert[]>;
  createAutonomousAlert(input: InsertAutonomousAlert): Promise<AutonomousAlert>;
  updateAutonomousAlert(id: number, patch: UpdateAutonomousAlert): Promise<AutonomousAlert | undefined>;

  // Phase 50 — Growth Optimization
  getGrowthExperiments(limit?: number): Promise<GrowthExperiment[]>;
  createGrowthExperiment(input: InsertGrowthExperiment): Promise<GrowthExperiment>;
  updateGrowthExperiment(id: number, patch: UpdateGrowthExperiment): Promise<GrowthExperiment | undefined>;
  getLatestSourcePerformance(limit?: number): Promise<SourcePerformanceSnapshot[]>;
  createSourcePerformanceSnapshot(input: InsertSourcePerformanceSnapshot): Promise<SourcePerformanceSnapshot>;
  getLatestFunnelLeaks(limit?: number): Promise<FunnelLeakReport[]>;
  createFunnelLeakReport(input: InsertFunnelLeakReport): Promise<FunnelLeakReport>;
  getLatestOfferPerformance(limit?: number): Promise<OfferPerformanceSnapshot[]>;
  createOfferPerformanceSnapshot(input: InsertOfferPerformanceSnapshot): Promise<OfferPerformanceSnapshot>;
  getSourcePerformanceCandidates(periodDays?: number): Promise<any[]>;
  getOfferPerformanceCandidates(periodDays?: number): Promise<any[]>;
  getFunnelLeakCandidates(periodDays?: number): Promise<any>;

  // Phase 51 — Autonomous Execution
  getExecutionPolicies(): Promise<ExecutionPolicy[]>;
  upsertExecutionPolicy(input: InsertExecutionPolicy): Promise<ExecutionPolicy>;
  updateExecutionPolicy(policyKey: string, patch: Partial<InsertExecutionPolicy>): Promise<ExecutionPolicy | undefined>;
  getExecutionQueue(limit?: number): Promise<ExecutionQueueItem[]>;
  createExecutionQueueItem(input: InsertExecutionQueueItem): Promise<ExecutionQueueItem>;
  updateExecutionQueueItem(id: number, patch: Partial<InsertExecutionQueueItem>): Promise<ExecutionQueueItem | undefined>;
  getAppliedChanges(limit?: number): Promise<AppliedChange[]>;
  createAppliedChange(input: InsertAppliedChange): Promise<AppliedChange>;
  updateAppliedChange(id: number, patch: UpdateAppliedChange): Promise<AppliedChange | undefined>;
  getAppliedChangeByKey(changeKey: string): Promise<AppliedChange | undefined>;
  getRollbackEvents(limit?: number): Promise<RollbackEvent[]>;
  createRollbackEvent(input: InsertRollbackEvent): Promise<RollbackEvent>;
  getApprovedExperimentsReadyForExecution(): Promise<GrowthExperiment[]>;
  getSafeOverrideCandidates(): Promise<any[]>;
  getSafeCtaCandidates(): Promise<any[]>;
  getLinksPriorityCandidates(): Promise<any[]>;
  getChangeImpactMetrics(changeKey: string): Promise<any>;
  seedDefaultExecutionPolicies(): Promise<void>;

  // Phase 52 — Founder Control, Scale & Maturity
  getUserRoles(): Promise<UserRole[]>;
  upsertUserRole(input: InsertUserRole): Promise<UserRole>;
  updateUserRole(id: number, patch: Partial<InsertUserRole>): Promise<UserRole | undefined>;
  getApprovalRequests(status?: string): Promise<ApprovalRequest[]>;
  createApprovalRequest(input: InsertApprovalRequest): Promise<ApprovalRequest>;
  updateApprovalRequest(id: number, patch: Partial<InsertApprovalRequest>): Promise<ApprovalRequest | undefined>;
  getAiExplanations(entityType?: string, entityId?: string, limit?: number): Promise<AiExplanation[]>;
  createAiExplanation(input: InsertAiExplanation): Promise<AiExplanation>;
  getSystemHealthSnapshots(limit?: number): Promise<SystemHealthSnapshot[]>;
  createSystemHealthSnapshot(input: InsertSystemHealthSnapshot): Promise<SystemHealthSnapshot>;
  getLatestHealthSnapshot(): Promise<SystemHealthSnapshot | undefined>;
  getQuarterlyStrategyReports(limit?: number): Promise<QuarterlyStrategyReport[]>;
  createQuarterlyStrategyReport(input: InsertQuarterlyStrategyReport): Promise<QuarterlyStrategyReport>;
  getFounderOverview(): Promise<any>;
  getWhatChangedToday(): Promise<any>;

  // Phase 67 — Cognitive Operating System
  getCognitiveDecisions(opts?: { kind?: string; status?: string; limit?: number }): Promise<CognitiveDecision[]>;
  createCognitiveDecision(input: InsertCognitiveDecision): Promise<CognitiveDecision>;
  replaceCognitiveDecisions(items: InsertCognitiveDecision[]): Promise<CognitiveDecision[]>;
  updateCognitiveDecisionStatus(id: number, status: string): Promise<CognitiveDecision | undefined>;
  getCognitiveBriefings(periodType?: string, limit?: number): Promise<CognitiveBriefing[]>;
  getCognitiveBriefing(id: number): Promise<CognitiveBriefing | undefined>;
  createCognitiveBriefing(input: InsertCognitiveBriefing): Promise<CognitiveBriefing>;
  getCognitiveConflicts(opts?: { status?: string; limit?: number }): Promise<CognitiveConflict[]>;
  createCognitiveConflict(input: InsertCognitiveConflict): Promise<CognitiveConflict>;
  replaceCognitiveConflicts(items: InsertCognitiveConflict[]): Promise<CognitiveConflict[]>;
  updateCognitiveConflictStatus(id: number, status: string): Promise<CognitiveConflict | undefined>;
  getAllCognitiveSignals(): Promise<CognitiveSignal[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // ─── Phase 68A — customer accounts + billing + AI credits ───────────────────
  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email.toLowerCase()));
    return user;
  }

  async createCustomer(email: string, passwordHash: string): Promise<User> {
    const [user] = await db.insert(users)
      .values({ email: email.toLowerCase(), passwordHash, premiumTier: "free" })
      .returning();
    return user;
  }

  async setUserStripeCustomerId(userId: string, stripeCustomerId: string): Promise<void> {
    await db.update(users).set({ stripeCustomerId }).where(eq(users.id, userId));
  }

  async setUserPremiumTier(userId: string, tier: string): Promise<void> {
    await db.update(users).set({ premiumTier: tier }).where(eq(users.id, userId));
  }

  async upsertSubscription(sub: InsertSubscription): Promise<Subscription> {
    const existing = sub.stripeSubscriptionId
      ? await this.getSubscriptionByStripeId(sub.stripeSubscriptionId)
      : undefined;
    if (existing) {
      const [updated] = await db.update(subscriptions)
        .set({ ...sub, updatedAt: new Date() })
        .where(eq(subscriptions.id, existing.id))
        .returning();
      return updated;
    }
    const [created] = await db.insert(subscriptions).values(sub).returning();
    return created;
  }

  // Phase 72.7 — lease-based atomic Stripe event claim (durable state machine:
  // processing → success | failed). Exactly one concurrent delivery of a given
  // event id wins the claim. Rows are RECLAIMABLE when a previous attempt
  // failed, or when a 'processing' claim is stale (> 5 min lease — the process
  // crashed after claiming), so an abandoned claim can never permanently
  // swallow fulfillment: Stripe's retry reclaims and reprocesses it.
  // Every successful claim carries a FENCING TOKEN: terminal state writes must
  // present it, so an expired-but-still-running owner whose lease was reclaimed
  // cannot ack or overwrite the new owner's state.
  //   "claimed"   → caller must fulfill (token returned).
  //   "duplicate" → already fulfilled successfully; acknowledge, skip.
  //   "in_flight" → another worker holds a fresh lease; respond retryable.
  async claimStripeWebhookEvent(eventId: string, eventType: string, livemode: boolean): Promise<{ status: "claimed" | "duplicate" | "in_flight"; token?: string }> {
    const token = randomUUID();
    const res = await db.execute(sql`
      INSERT INTO stripe_processed_events (event_id, event_type, livemode, processed_at, result, metadata)
      VALUES (${eventId}, ${eventType}, ${livemode}, now(), 'processing', ${JSON.stringify({ token })}::jsonb)
      ON CONFLICT (event_id) DO UPDATE
        SET processed_at = now(), result = 'processing', metadata = EXCLUDED.metadata
        WHERE stripe_processed_events.result IS DISTINCT FROM 'success'
          AND (stripe_processed_events.result = 'failed'
               OR stripe_processed_events.processed_at < now() - interval '5 minutes')
      RETURNING event_id
    `);
    if ((res as any).rows?.length) return { status: "claimed", token };
    const [row] = await db.select().from(stripeProcessedEvents)
      .where(eq(stripeProcessedEvents.eventId, eventId));
    return { status: row?.result === "success" ? "duplicate" : "in_flight" };
  }

  // Fenced terminal-state write: with a token, only the current lease owner's
  // write lands (returns false when the lease was reclaimed by another worker).
  async markStripeWebhookEventResult(eventId: string, result: string, token?: string): Promise<boolean> {
    const res = token
      ? await db.execute(sql`
          UPDATE stripe_processed_events SET result = ${result}
          WHERE event_id = ${eventId} AND metadata->>'token' = ${token}
          RETURNING event_id`)
      : await db.execute(sql`
          UPDATE stripe_processed_events SET result = ${result}
          WHERE event_id = ${eventId}
          RETURNING event_id`);
    return ((res as any).rows?.length ?? 0) > 0;
  }

  // Phase 72.7 — exactly-once, crash-safe credit grant. The per-(subscription,
  // tier, billing period) grant marker is committed in the SAME transaction as
  // the balance reset: a crash rolls back both (retry re-grants), a commit
  // makes both durable (any replay sees the marker and never re-credits).
  // Concurrent grants serialize on the marker row lock — exactly one wins.
  async applyPlanCreditsWithGrant(userId: string, monthlyAllotment: number, grantKey: string, livemode: boolean): Promise<boolean> {
    return db.transaction(async (tx) => {
      await tx.insert(aiCredits)
        .values({ userId, balance: monthlyAllotment, monthlyAllotment })
        .onConflictDoNothing({ target: aiCredits.userId });
      const res = await tx.execute(sql`
        INSERT INTO stripe_processed_events (event_id, event_type, livemode, processed_at, result)
        VALUES (${grantKey}, 'credit_grant', ${livemode}, now(), 'success')
        ON CONFLICT (event_id) DO UPDATE
          SET processed_at = now(), result = 'success'
          WHERE stripe_processed_events.result IS DISTINCT FROM 'success'
        RETURNING event_id
      `);
      const granted = (((res as any).rows?.length ?? 0) > 0);
      const set: Record<string, unknown> = { monthlyAllotment, updatedAt: new Date() };
      if (granted) { set.balance = monthlyAllotment; set.lastResetAt = new Date(); }
      await tx.update(aiCredits).set(set).where(eq(aiCredits.userId, userId));
      return granted;
    });
  }

  // Release a failed claim so a legitimate Stripe retry (same event.id) can
  // reprocess. Called only when fulfillment threw — never after success.
  async releaseStripeWebhookEvent(eventId: string): Promise<void> {
    await db.delete(stripeProcessedEvents)
      .where(eq(stripeProcessedEvents.eventId, eventId));
  }

  // Phase 72.7 — atomic, ordering-enforced subscription sync. The staleness
  // decision and the write are ONE statement: the ON CONFLICT row lock
  // serializes concurrent lifecycle events for the same subscription, and the
  // conditional WHERE re-evaluates against the committed row, so an older
  // event that lost the race can never overwrite newer tier/status/period
  // state. Returns whether the incoming event won (only winners may apply
  // entitlements/credits). Guards:
  //   • event-time monotonic: last_event_at never regresses
  //   • billing-period monotonic: current_period_end never regresses
  //   • cancellation terminal: an active event can't resurrect a canceled row
  //     unless it describes a strictly newer billing period
  async upsertSubscriptionIfNewer(sub: InsertSubscription): Promise<boolean> {
    const res = await db.execute(sql`
      INSERT INTO subscriptions
        (user_id, stripe_subscription_id, stripe_customer_id, status, tier,
         current_period_end, cancel_at_period_end, last_event_at, updated_at)
      VALUES
        (${sub.userId}, ${sub.stripeSubscriptionId}, ${sub.stripeCustomerId ?? null},
         ${sub.status}, ${sub.tier}, ${sub.currentPeriodEnd ?? null},
         ${sub.cancelAtPeriodEnd ?? false}, ${sub.lastEventAt ?? null}, now())
      ON CONFLICT (stripe_subscription_id) DO UPDATE SET
        user_id = EXCLUDED.user_id,
        stripe_customer_id = COALESCE(EXCLUDED.stripe_customer_id, subscriptions.stripe_customer_id),
        status = EXCLUDED.status,
        tier = EXCLUDED.tier,
        current_period_end = COALESCE(EXCLUDED.current_period_end, subscriptions.current_period_end),
        cancel_at_period_end = EXCLUDED.cancel_at_period_end,
        last_event_at = COALESCE(EXCLUDED.last_event_at, subscriptions.last_event_at),
        updated_at = now()
      WHERE
        (EXCLUDED.last_event_at IS NULL
         OR subscriptions.last_event_at IS NULL
         OR subscriptions.last_event_at < EXCLUDED.last_event_at
         -- Stripe event.created is second-resolution, so equal timestamps are
         -- NOT a total order. An equal-time write may only win when it is a
         -- no-op (identical tier+status — replay convergence) or a terminal
         -- cancellation (deletion is always the last event for a sub id).
         -- Conflicting same-second states are rejected; the caller reconciles
         -- from the authoritative Stripe subscription object instead.
         OR (subscriptions.last_event_at = EXCLUDED.last_event_at
             AND (EXCLUDED.status = 'canceled'
                  OR (subscriptions.tier = EXCLUDED.tier
                      AND subscriptions.status = EXCLUDED.status))))
        AND (EXCLUDED.current_period_end IS NULL
         OR subscriptions.current_period_end IS NULL
         OR subscriptions.current_period_end <= EXCLUDED.current_period_end)
        AND (subscriptions.status <> 'canceled'
         OR EXCLUDED.status = 'canceled'
         OR (EXCLUDED.current_period_end IS NOT NULL
             AND (subscriptions.current_period_end IS NULL
                  OR EXCLUDED.current_period_end > subscriptions.current_period_end)))
      RETURNING id
    `);
    return (((res as any).rows?.length ?? 0) > 0);
  }

  async getSubscriptionByStripeId(stripeSubscriptionId: string): Promise<Subscription | undefined> {
    const [row] = await db.select().from(subscriptions)
      .where(eq(subscriptions.stripeSubscriptionId, stripeSubscriptionId));
    return row;
  }

  async getActiveSubscriptionForUser(userId: string): Promise<Subscription | undefined> {
    const [row] = await db.select().from(subscriptions)
      .where(and(
        eq(subscriptions.userId, userId),
        inArray(subscriptions.status, ["active", "trialing", "past_due"]),
      ))
      .orderBy(desc(subscriptions.currentPeriodEnd))
      .limit(1);
    return row;
  }

  // Phase 72.7 — eligible-replacement lookup for entitlement re-derivation.
  // Filters to active/trialing IN SQL (a later-ending past_due row must not
  // shadow a valid active replacement) and excludes the lost subscription id.
  async getEligibleReplacementSubscriptionForUser(userId: string, excludedSubId?: string): Promise<Subscription | undefined> {
    const conditions = [
      eq(subscriptions.userId, userId),
      inArray(subscriptions.status, ["active", "trialing"]),
    ];
    if (excludedSubId) conditions.push(ne(subscriptions.stripeSubscriptionId, excludedSubId));
    const [row] = await db.select().from(subscriptions)
      .where(and(...conditions))
      .orderBy(desc(subscriptions.currentPeriodEnd))
      .limit(1);
    return row;
  }

  async listSubscriptionsByStatus(statuses: string[]): Promise<Subscription[]> {
    if (statuses.length === 0) return [];
    return db.select().from(subscriptions).where(inArray(subscriptions.status, statuses));
  }

  async ensureAiCredits(userId: string, monthlyAllotment: number): Promise<AiCredits> {
    const existing = await this.getAiCredits(userId);
    if (existing) return existing;
    const [created] = await db.insert(aiCredits)
      .values({ userId, balance: monthlyAllotment, monthlyAllotment })
      .onConflictDoNothing({ target: aiCredits.userId })
      .returning();
    if (created) return created;
    // Lost the race — row already created concurrently.
    return (await this.getAiCredits(userId))!;
  }

  async getAiCredits(userId: string): Promise<AiCredits | undefined> {
    const [row] = await db.select().from(aiCredits).where(eq(aiCredits.userId, userId));
    return row;
  }

  // Atomic, race-safe decrement. Returns the updated row, or null if there were
  // not enough credits (the guarded UPDATE matched no row).
  async consumeAiCredit(userId: string, cost: number): Promise<AiCredits | null> {
    const [row] = await db.update(aiCredits)
      .set({ balance: sql`${aiCredits.balance} - ${cost}`, updatedAt: new Date() })
      .where(and(eq(aiCredits.userId, userId), gte(aiCredits.balance, cost)))
      .returning();
    return row ?? null;
  }

  async refundAiCredit(userId: string, cost: number): Promise<void> {
    if (!Number.isInteger(cost) || cost <= 0) return;
    await db.update(aiCredits)
      .set({ balance: sql`${aiCredits.balance} + ${cost}`, updatedAt: new Date() })
      .where(eq(aiCredits.userId, userId));
  }

  async setAiCreditAllotment(userId: string, monthlyAllotment: number, resetBalance: boolean): Promise<AiCredits> {
    await this.ensureAiCredits(userId, monthlyAllotment);
    const set: any = { monthlyAllotment, updatedAt: new Date() };
    if (resetBalance) { set.balance = monthlyAllotment; set.lastResetAt = new Date(); }
    const [row] = await db.update(aiCredits).set(set).where(eq(aiCredits.userId, userId)).returning();
    return row;
  }

  async listAiCreditAccounts(dueBefore?: Date): Promise<AiCredits[]> {
    // Phase 69 — filtered batch: callers that only need accounts due for a
    // monthly reset pass a cutoff so the whole table is never loaded.
    if (dueBefore) {
      return db.select().from(aiCredits)
        .where(or(isNull(aiCredits.lastResetAt), lte(aiCredits.lastResetAt, dueBefore)));
    }
    return db.select().from(aiCredits);
  }

  async setPremiumFeatures(userId: string, featureKeys: string[], source: string): Promise<void> {
    await db.transaction(async (tx) => {
      // Replace subscription-sourced entitlements; preserve manual grants.
      await tx.delete(userPremiumFeatures)
        .where(and(eq(userPremiumFeatures.userId, userId), eq(userPremiumFeatures.source, source)));
      if (featureKeys.length > 0) {
        await tx.insert(userPremiumFeatures)
          .values(featureKeys.map((featureKey) => ({ userId, featureKey, source, enabled: true })))
          .onConflictDoNothing({ target: [userPremiumFeatures.userId, userPremiumFeatures.featureKey] });
      }
    });
  }

  async getPremiumFeatures(userId: string): Promise<UserPremiumFeature[]> {
    return db.select().from(userPremiumFeatures)
      .where(and(eq(userPremiumFeatures.userId, userId), eq(userPremiumFeatures.enabled, true)));
  }

  async createContactMessage(message: InsertContactMessage): Promise<ContactMessage> {
    const [contactMessage] = await db.insert(contactMessages).values(message).returning();
    return contactMessage;
  }

  async getContactMessages(limit = 1000): Promise<ContactMessage[]> {
    // Phase 69 — bounded read: newest N rows, returned oldest-first to
    // preserve the original ascending-createdAt ordering contract.
    const rows = await db.select().from(contactMessages)
      .orderBy(desc(contactMessages.createdAt))
      .limit(limit);
    return rows.reverse();
  }

  async getContactMessageById(id: number): Promise<ContactMessage | undefined> {
    const [row] = await db.select().from(contactMessages)
      .where(eq(contactMessages.id, id)).limit(1);
    return row;
  }

  async replyContactMessage(id: number): Promise<ContactMessage | undefined> {
    const [updated] = await db
      .update(contactMessages)
      .set({ repliedAt: new Date() })
      .where(eq(contactMessages.id, id))
      .returning();
    return updated;
  }

  async createNewsletterSubscriber(subscriber: InsertNewsletterSubscriber): Promise<NewsletterSubscriber> {
    const [newsletterSubscriber] = await db.insert(newsletterSubscribers).values(subscriber).returning();
    return newsletterSubscriber;
  }

  async getNewsletterSubscribers(limit = 5000): Promise<NewsletterSubscriber[]> {
    // Phase 69 — bounded read (newest first). Rows are tiny; 5000 covers the
    // dashboard list use case without an unbounded full-table load.
    return db.select().from(newsletterSubscribers)
      .orderBy(desc(newsletterSubscribers.subscribedAt))
      .limit(limit);
  }

  async createLeadMagnetLead(lead: InsertLeadMagnetLead): Promise<LeadMagnetLead> {
    const [created] = await db.insert(leadMagnetLeads).values(lead).returning();
    return created;
  }

  async getLeadMagnetLeadByEmail(email: string): Promise<LeadMagnetLead | undefined> {
    const [found] = await db
      .select()
      .from(leadMagnetLeads)
      .where(eq(leadMagnetLeads.email, email))
      .limit(1);
    return found;
  }

  async updateLeadMagnetLeadSource(id: number, source: string): Promise<LeadMagnetLead> {
    const [updated] = await db
      .update(leadMagnetLeads)
      .set({ source, updatedAt: new Date() })
      .where(eq(leadMagnetLeads.id, id))
      .returning();
    return updated;
  }

  async getLeadMagnetLeads(limit = 1000): Promise<LeadMagnetLead[]> {
    return db.select().from(leadMagnetLeads)
      .orderBy(desc(leadMagnetLeads.createdAt))
      .limit(limit);
  }

  async getOrCreateChatSession(sessionId: string): Promise<ChatConversation> {
    const [existing] = await db
      .select()
      .from(chatConversations)
      .where(eq(chatConversations.sessionId, sessionId));

    if (existing) return existing;

    const [created] = await db
      .insert(chatConversations)
      .values({ sessionId, messages: [] })
      .returning();

    return created;
  }

  async appendChatMessage(sessionId: string, message: ChatMessage): Promise<void> {
    const conversation = await this.getOrCreateChatSession(sessionId);
    const currentMessages = (conversation.messages as ChatMessage[]) ?? [];
    const updatedMessages = [...currentMessages, message];

    await db
      .update(chatConversations)
      .set({ messages: updatedMessages, updatedAt: new Date() })
      .where(eq(chatConversations.sessionId, sessionId));
  }

  async updateChatLead(sessionId: string, name?: string, email?: string): Promise<void> {
    const updates: Partial<ChatConversation> = { updatedAt: new Date() };
    if (name) updates.leadName = name;
    if (email) updates.leadEmail = email;

    await db
      .update(chatConversations)
      .set(updates)
      .where(eq(chatConversations.sessionId, sessionId));
  }

  async getChatConversation(sessionId: string): Promise<ChatConversation | undefined> {
    const [conversation] = await db
      .select()
      .from(chatConversations)
      .where(eq(chatConversations.sessionId, sessionId));
    return conversation;
  }

  async getAllChatConversations(temperature?: string, limit = 500): Promise<ChatConversation[]> {
    // Phase 69 — bounded read. Full rows (incl. transcripts) are only needed
    // by the dashboard lead views; cap to the most recently active N.
    const query = db.select().from(chatConversations);
    if (temperature && temperature !== "all") {
      return query
        .where(eq(chatConversations.leadTemperature, temperature))
        .orderBy(desc(chatConversations.updatedAt))
        .limit(limit);
    }
    return query.orderBy(desc(chatConversations.updatedAt)).limit(limit);
  }

  async getChatConversationsLite(opts?: { limit?: number; since?: Date }): Promise<ChatConversationLite[]> {
    // Phase 69 — light rows for analytics/digest/growth: excludes the fat
    // `messages` jsonb column. Optional `since` bounds by updatedAt (a
    // conversation created in-window always has updatedAt >= createdAt).
    const limit = opts?.limit ?? 5000;
    if (opts?.since) {
      return db.select(chatConversationLiteColumns).from(chatConversations)
        .where(gte(chatConversations.updatedAt, opts.since))
        .orderBy(desc(chatConversations.updatedAt))
        .limit(limit);
    }
    return db.select(chatConversationLiteColumns).from(chatConversations)
      .orderBy(desc(chatConversations.updatedAt))
      .limit(limit);
  }

  async getChatTotals(): Promise<{ total: number; last7d: number; leadsTotal: number; leads7d: number }> {
    // Phase 69 — exact all-time/windowed counts via SQL, never by loading rows.
    const [row] = await db
      .select({
        total: sql<number>`cast(count(*) as int)`,
        last7d: sql<number>`cast(count(*) filter (where ${chatConversations.createdAt} >= now() - interval '7 days') as int)`,
        leadsTotal: sql<number>`cast(count(*) filter (where ${chatConversations.leadEmail} is not null and ${chatConversations.leadEmail} <> '') as int)`,
        leads7d: sql<number>`cast(count(*) filter (where ${chatConversations.leadEmail} is not null and ${chatConversations.leadEmail} <> '' and ${chatConversations.createdAt} >= now() - interval '7 days') as int)`,
      })
      .from(chatConversations);
    return row ?? { total: 0, last7d: 0, leadsTotal: 0, leads7d: 0 };
  }

  async getCaptureTotals(): Promise<{
    contacts: { total: number; last7d: number; last24h: number; unreplied: number };
    subscribers: { total: number; last7d: number; last24h: number };
  }> {
    const [[contactsRow], [subsRow]] = await Promise.all([
      db.select({
        total: sql<number>`cast(count(*) as int)`,
        last7d: sql<number>`cast(count(*) filter (where ${contactMessages.createdAt} >= now() - interval '7 days') as int)`,
        last24h: sql<number>`cast(count(*) filter (where ${contactMessages.createdAt} >= now() - interval '24 hours') as int)`,
        unreplied: sql<number>`cast(count(*) filter (where ${contactMessages.repliedAt} is null) as int)`,
      }).from(contactMessages),
      db.select({
        total: sql<number>`cast(count(*) as int)`,
        last7d: sql<number>`cast(count(*) filter (where ${newsletterSubscribers.subscribedAt} >= now() - interval '7 days') as int)`,
        last24h: sql<number>`cast(count(*) filter (where ${newsletterSubscribers.subscribedAt} >= now() - interval '24 hours') as int)`,
      }).from(newsletterSubscribers),
    ]);
    return {
      contacts: contactsRow ?? { total: 0, last7d: 0, last24h: 0, unreplied: 0 },
      subscribers: subsRow ?? { total: 0, last7d: 0, last24h: 0 },
    };
  }

  async updateChatIntelligence(sessionId: string, data: Partial<ChatConversation>): Promise<void> {
    await db
      .update(chatConversations)
      .set(data)
      .where(eq(chatConversations.sessionId, sessionId));
  }

  async getChatSession(sessionId: string): Promise<ChatConversation | undefined> {
    const [row] = await db
      .select()
      .from(chatConversations)
      .where(eq(chatConversations.sessionId, sessionId));
    return row;
  }

  async updateChatSummary(sessionId: string, data: {
    sessionSummary?: string;
    leadQuality?: string;
    recommendedFollowup?: string;
    ctaShown?: string;
    conversionOutcome?: string;
  }): Promise<void> {
    await db
      .update(chatConversations)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(chatConversations.sessionId, sessionId));
  }

  async markLeadConverted(sessionId: string): Promise<void> {
    await db
      .update(chatConversations)
      .set({
        conversionOutcome: "converted",
        assignedStage: "converted",
        leadTemperature: "priority",
        updatedAt: new Date(),
      })
      .where(eq(chatConversations.sessionId, sessionId));
  }

  async recordPageView(page: string): Promise<void> {
    await db.insert(pageViews).values({ page });
  }

  // Bounded read — page-view rows from the last `days` only (default 90), with a
  // hard row cap. The pageViews table grows without bound in production; loading
  // it whole into Node memory caused out-of-memory events on the fixed-size prod
  // instance. All-time totals come from getVisitTotals() (SQL COUNT) instead.
  async getPageViews(days = 90): Promise<{ createdAt: Date; page: string }[]> {
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
    return db.select({ createdAt: pageViews.createdAt, page: pageViews.page })
      .from(pageViews)
      .where(gte(pageViews.createdAt, since))
      .orderBy(desc(pageViews.createdAt))
      .limit(50_000);
  }

  // All-time + windowed visit counts computed in SQL — never materializes rows.
  async getVisitTotals(): Promise<{ total: number; last7d: number; last24h: number }> {
    const [row] = await db
      .select({
        total: sql<number>`cast(count(*) as int)`,
        last7d: sql<number>`cast(count(*) filter (where ${pageViews.createdAt} >= now() - interval '7 days') as int)`,
        last24h: sql<number>`cast(count(*) filter (where ${pageViews.createdAt} >= now() - interval '24 hours') as int)`,
      })
      .from(pageViews);
    return row ?? { total: 0, last7d: 0, last24h: 0 };
  }

  async recordClick(product: string, label: string): Promise<void> {
    await db.insert(clickEvents).values({ product, label });
  }

  async getClickStats(): Promise<{ product: string; label: string; count: number }[]> {
    return db
      .select({
        product: clickEvents.product,
        label: clickEvents.label,
        count: sql<number>`cast(count(*) as int)`,
      })
      .from(clickEvents)
      .groupBy(clickEvents.product, clickEvents.label)
      .orderBy(sql`count(*) desc`);
  }

  // Phase 72.1 — homepage analytics. Event names are validated at the route
  // (closed enum) before this is called; metadata is size-capped at the route.
  async recordHomepageEvent(event: string, metadata?: Record<string, unknown> | null): Promise<void> {
    await db.insert(homepageEvents).values({ event, metadata: metadata ?? null });
  }

  // KPI summary computed entirely in SQL (count(*) FILTER + GROUP BY) — never
  // materializes rows, per the Phase 69 bounded-reads discipline.
  async getHomepageAnalyticsSummary(): Promise<{
    totals: { allTime: number; last7d: number; last24h: number };
    byEvent: { event: string; allTime: number; last7d: number; last24h: number }[];
    generatedAt: string;
  }> {
    const [totalsRow] = await db
      .select({
        allTime: sql<number>`cast(count(*) as int)`,
        last7d: sql<number>`cast(count(*) filter (where ${homepageEvents.createdAt} >= now() - interval '7 days') as int)`,
        last24h: sql<number>`cast(count(*) filter (where ${homepageEvents.createdAt} >= now() - interval '24 hours') as int)`,
      })
      .from(homepageEvents);

    const byEvent = await db
      .select({
        event: homepageEvents.event,
        allTime: sql<number>`cast(count(*) as int)`,
        last7d: sql<number>`cast(count(*) filter (where ${homepageEvents.createdAt} >= now() - interval '7 days') as int)`,
        last24h: sql<number>`cast(count(*) filter (where ${homepageEvents.createdAt} >= now() - interval '24 hours') as int)`,
      })
      .from(homepageEvents)
      .groupBy(homepageEvents.event)
      .orderBy(sql`count(*) desc`);

    return {
      totals: totalsRow ?? { allTime: 0, last7d: 0, last24h: 0 },
      byEvent,
      generatedAt: new Date().toISOString(),
    };
  }

  // ── Phase 72.2 — Strategy Session funnel analytics ─────────────────────────

  async recordFunnelEvent(input: FunnelAnalyticsRequest): Promise<void> {
    // Never turn empty or storage-blocked anonymous identifiers into a shared
    // journey.  NULL intentionally makes each event a separate anonymous row.
    const anonymousId = (value: string | undefined) => {
      const id = value?.trim();
      return id && id !== "anon" ? id : null;
    };
    await db.insert(strategyFunnelEvents).values({
      eventName: input.event,
      sessionId: anonymousId(input.sessionId),
      visitorId: anonymousId(input.visitorId),
      page: input.page ?? null,
      referrer: input.referrer ?? null,
      source: input.source ?? null,
      medium: input.medium ?? null,
      campaign: input.campaign ?? null,
      device: input.device ?? null,
      browser: input.browser ?? null,
      metadata: input.metadata ?? null,
    });
  }

  // Full funnel KPI summary computed entirely in SQL (count(*) FILTER, GROUP BY,
  // date_trunc) — never materializes event rows in Node, per the Phase 69
  // bounded-reads discipline. Stage counts are DISTINCT sessions; events sent
  // without a sessionId each count as their own session (coalesce on row id).
  async getFunnelAnalyticsSummary(): Promise<FunnelAnalyticsSummary> {
    const sessionExpr = sql`coalesce(session_id, 'anon-' || id::text)`;
    const stageFilter = (events: string[]) =>
      sql`count(distinct ${sessionExpr}) filter (where event_name in (${sql.join(events.map((e) => sql`${e}`), sql`, `)}))`;

    const STAGE_EVENTS: Record<Exclude<FunnelStageKey, "visitors">, string[]> = {
      strategy: ["strategy_page_view"],
      pricing: ["pricing_view", "pricing_section_view"],
      plan: ["plan_selected"],
      checkout: ["checkout_started"],
      payment: ["checkout_completed"],
      booked: ["booking_completed"],
    };

    // 1. Stage counts (one aggregate row) + homepage visitors from page_views.
    const stagesRes = await db.execute(sql`
      SELECT
        ${stageFilter(STAGE_EVENTS.strategy)}::int AS strategy,
        ${stageFilter(STAGE_EVENTS.pricing)}::int  AS pricing,
        ${stageFilter(STAGE_EVENTS.plan)}::int     AS plan,
        ${stageFilter(STAGE_EVENTS.checkout)}::int AS checkout,
        ${stageFilter(STAGE_EVENTS.payment)}::int  AS payment,
        ${stageFilter(STAGE_EVENTS.booked)}::int   AS booked
      FROM strategy_funnel_events
    `);
    const stageRow: any = (stagesRes as any)?.rows?.[0] ?? {};

    const visitorsRes = await db.execute(sql`
      SELECT count(*)::int AS visitors FROM page_views WHERE page = '/'
    `);
    const visitors = Number((visitorsRes as any)?.rows?.[0]?.visitors ?? 0);

    const stageCounts: Record<FunnelStageKey, number> = {
      visitors,
      strategy: Number(stageRow.strategy ?? 0),
      pricing: Number(stageRow.pricing ?? 0),
      plan: Number(stageRow.plan ?? 0),
      checkout: Number(stageRow.checkout ?? 0),
      payment: Number(stageRow.payment ?? 0),
      booked: Number(stageRow.booked ?? 0),
    };

    const STAGE_LABELS: Record<FunnelStageKey, string> = {
      visitors: "Homepage Visitors",
      strategy: "Strategy Page",
      pricing: "Pricing Viewed",
      plan: "Plan Selected",
      checkout: "Checkout Started",
      payment: "Payment Completed",
      booked: "Session Booked",
    };
    const ORDER: FunnelStageKey[] = ["visitors", "strategy", "pricing", "plan", "checkout", "payment", "booked"];
    const stages: FunnelStage[] = ORDER.map((key) => ({ key, label: STAGE_LABELS[key], count: stageCounts[key] }));

    const pct = (num: number, den: number): number | null =>
      den > 0 ? Math.round((num / den) * 1000) / 10 : null;

    const conversions: FunnelConversion[] = [];
    for (let i = 0; i < ORDER.length - 1; i++) {
      const from = ORDER[i];
      const to = ORDER[i + 1];
      const conversionPct = pct(stageCounts[to], stageCounts[from]);
      conversions.push({
        from,
        to,
        fromCount: stageCounts[from],
        toCount: stageCounts[to],
        conversionPct,
        dropOffPct: conversionPct === null ? null : Math.round((100 - conversionPct) * 10) / 10,
      });
    }

    // 1b. Phase 72.3 corrective work — normalized unique-journey funnel.
    // Each visitor/session journey is reduced to its FURTHEST valid stage and
    // counted cumulatively through every preceding stage, so normalized counts
    // are monotonically non-increasing (a later stage can never exceed an
    // earlier one) and conversions are structurally ≤ 100%.
    const normRes = await db.execute(sql`
      SELECT
        count(*) FILTER (WHERE furthest >= 1)::int AS strategy,
        count(*) FILTER (WHERE furthest >= 2)::int AS pricing,
        count(*) FILTER (WHERE furthest >= 3)::int AS plan,
        count(*) FILTER (WHERE furthest >= 4)::int AS checkout,
        count(*) FILTER (WHERE furthest >= 5)::int AS payment,
        count(*) FILTER (WHERE furthest >= 6)::int AS booked,
        count(*) FILTER (WHERE furthest >= 2 AND NOT has_entry)::int AS out_of_order
      FROM (
        SELECT
          max(CASE event_name
            WHEN 'strategy_page_view'   THEN 1
            WHEN 'pricing_view'         THEN 2
            WHEN 'pricing_section_view' THEN 2
            WHEN 'plan_selected'        THEN 3
            WHEN 'checkout_started'     THEN 4
            WHEN 'checkout_completed'   THEN 5
            WHEN 'booking_completed'    THEN 6
            ELSE 0 END) AS furthest,
          bool_or(event_name = 'strategy_page_view') AS has_entry
        FROM strategy_funnel_events
        GROUP BY coalesce(session_id, 'anon-' || id::text)
      ) journeys
    `);
    const normRow: any = (normRes as any)?.rows?.[0] ?? {};
    const normalizedCounts: Record<FunnelStageKey, number> = {
      visitors,
      strategy: Number(normRow.strategy ?? 0),
      pricing: Number(normRow.pricing ?? 0),
      plan: Number(normRow.plan ?? 0),
      checkout: Number(normRow.checkout ?? 0),
      payment: Number(normRow.payment ?? 0),
      booked: Number(normRow.booked ?? 0),
    };
    const outOfOrderSessions = Number(normRow.out_of_order ?? 0);

    const dupRes = await db.execute(sql`
      SELECT coalesce(sum(cnt - 1), 0)::int AS duplicates FROM (
        SELECT count(*) AS cnt
        FROM strategy_funnel_events
        GROUP BY coalesce(session_id, 'anon-' || id::text), event_name
        HAVING count(*) > 1
      ) d
    `);
    const duplicateEvents = Number((dupRes as any)?.rows?.[0]?.duplicates ?? 0);

    // Displayed percentages are hard-capped to the 0–100 range (the visitors →
    // strategy edge crosses data sources, so the cap can bind there).
    const pctCapped = (num: number, den: number): number | null =>
      den > 0 ? Math.min(100, Math.max(0, Math.round((num / den) * 1000) / 10)) : null;

    const normalizedStages: FunnelStage[] = ORDER.map((key) => ({
      key, label: STAGE_LABELS[key], count: normalizedCounts[key],
    }));
    const normalizedConversions: FunnelConversion[] = [];
    for (let i = 0; i < ORDER.length - 1; i++) {
      const from = ORDER[i];
      const to = ORDER[i + 1];
      const conversionPct = pctCapped(normalizedCounts[to], normalizedCounts[from]);
      normalizedConversions.push({
        from,
        to,
        fromCount: normalizedCounts[from],
        toCount: normalizedCounts[to],
        conversionPct,
        dropOffPct: conversionPct === null ? null : Math.min(100, Math.max(0, Math.round((100 - conversionPct) * 10) / 10)),
      });
    }

    // 2. Average completion time (first strategy view → booking completed).
    const completionRes = await db.execute(sql`
      SELECT round(avg(extract(epoch FROM (booked_at - started_at))) / 60.0, 1)::float AS avg_minutes
      FROM (
        SELECT session_id,
               min(created_at) FILTER (WHERE event_name = 'strategy_page_view')  AS started_at,
               min(created_at) FILTER (WHERE event_name = 'booking_completed')   AS booked_at
        FROM strategy_funnel_events
        WHERE session_id IS NOT NULL
        GROUP BY session_id
      ) t
      WHERE started_at IS NOT NULL AND booked_at IS NOT NULL AND booked_at >= started_at
    `);
    const avgRaw = (completionRes as any)?.rows?.[0]?.avg_minutes;
    const avgCompletionMinutes = avgRaw === null || avgRaw === undefined ? null : Number(avgRaw);

    // 3. Top sources / campaigns / plans (bounded GROUP BY, top 10 each).
    const topQuery = async (column: string): Promise<{ name: string; count: number }[]> => {
      const res = await db.execute(sql`
        SELECT ${sql.raw(column)} AS name, count(*)::int AS count
        FROM strategy_funnel_events
        WHERE ${sql.raw(column)} IS NOT NULL AND ${sql.raw(column)} <> ''
        GROUP BY ${sql.raw(column)}
        ORDER BY count(*) DESC
        LIMIT 10
      `);
      const rows: any[] = (res as any)?.rows ?? [];
      return rows.map((r) => ({ name: String(r.name), count: Number(r.count) || 0 }));
    };
    const topSources = await topQuery("source");
    const topCampaigns = await topQuery("campaign");

    const plansRes = await db.execute(sql`
      SELECT metadata->>'plan' AS name, count(*)::int AS count
      FROM strategy_funnel_events
      WHERE event_name = 'plan_selected' AND metadata->>'plan' IS NOT NULL AND metadata->>'plan' <> ''
      GROUP BY metadata->>'plan'
      ORDER BY count(*) DESC
      LIMIT 10
    `);
    const topPlans = ((plansRes as any)?.rows ?? []).map((r: any) => ({
      name: String(r.name),
      count: Number(r.count) || 0,
    }));

    // 4. Daily (30d) / weekly (12w) / monthly (12m) funnel series.
    const periodQuery = async (trunc: "day" | "week" | "month", interval: string): Promise<FunnelPeriodBucket[]> => {
      // trunc is a closed union (never user input) — inline it via sql.raw so
      // SELECT and GROUP BY share the same expression (a parameterized $1 in
      // both places is treated as two different expressions → 42803).
      const truncExpr = sql.raw(`date_trunc('${trunc}', created_at)`);
      const res = await db.execute(sql`
        SELECT to_char(${truncExpr}, 'YYYY-MM-DD') AS bucket,
          ${stageFilter(STAGE_EVENTS.strategy)}::int AS strategy,
          ${stageFilter(STAGE_EVENTS.pricing)}::int  AS pricing,
          ${stageFilter(STAGE_EVENTS.plan)}::int     AS plan,
          ${stageFilter(STAGE_EVENTS.checkout)}::int AS checkout,
          ${stageFilter(STAGE_EVENTS.payment)}::int  AS payment,
          ${stageFilter(STAGE_EVENTS.booked)}::int   AS booked
        FROM strategy_funnel_events
        WHERE created_at >= now() - ${sql.raw(`interval '${interval}'`)}
        GROUP BY ${truncExpr}
        ORDER BY ${truncExpr}
      `);
      const rows: any[] = (res as any)?.rows ?? [];
      return rows.map((r) => ({
        bucket: String(r.bucket),
        strategy: Number(r.strategy) || 0,
        pricing: Number(r.pricing) || 0,
        plan: Number(r.plan) || 0,
        checkout: Number(r.checkout) || 0,
        payment: Number(r.payment) || 0,
        booked: Number(r.booked) || 0,
      }));
    };
    const daily = await periodQuery("day", "30 days");
    const weekly = await periodQuery("week", "12 weeks");
    const monthly = await periodQuery("month", "12 months");

    return {
      stages,
      conversions,
      normalizedStages,
      normalizedConversions,
      diagnostics: { outOfOrderSessions, duplicateEvents },
      overall: {
        visitors,
        booked: normalizedCounts.booked,
        conversionPct: pctCapped(normalizedCounts.booked, visitors),
      },
      avgCompletionMinutes,
      topSources,
      topCampaigns,
      topPlans,
      daily,
      weekly,
      monthly,
      generatedAt: new Date().toISOString(),
    };
  }

  // ─── Phase 72.3: Revenue Intelligence ──────────────────────────────────────
  // Idempotent insert: trusted callers set (or we derive) a deterministic
  // dedupe key; the partial unique index makes duplicate inserts no-ops so a
  // retried Stripe webhook can never double-count revenue.
  async recordRevenueIntelEvent(input: RevenueAnalyticsRequest): Promise<{ inserted: boolean }> {
    const anonymousId = (value: string | undefined) => {
      const id = value?.trim();
      return id && id !== "anon" ? id : null;
    };
    const dedupeKey =
      input.dedupeKey ??
      (input.stripeSessionId && (input.event === "payment_completed" || input.event === "subscription_started")
        ? `stripe:${input.event}:${input.stripeSessionId}`
        : undefined);
    const rows = await db.insert(revenueIntelligenceEvents).values({
      eventType: input.event,
      revenueSource: input.revenueSource,
      amountCents: input.amountCents ?? 0,
      currency: (input.currency ?? "USD").toUpperCase(),
      ...(input.occurredAt ? { occurredAt: new Date(input.occurredAt) } : {}),
      visitorId: anonymousId(input.visitorId),
      sessionId: anonymousId(input.sessionId),
      userId: input.userId ?? null,
      leadId: input.leadId ?? null,
      orderId: input.orderId ?? null,
      stripeSessionId: input.stripeSessionId ?? null,
      stripePaymentIntentId: input.stripePaymentIntentId ?? null,
      productId: input.productId ?? null,
      productName: input.productName ?? null,
      planName: input.planName ?? null,
      page: input.page ?? null,
      landingPage: input.landingPage ?? null,
      referrer: input.referrer ?? null,
      utmSource: input.utmSource ?? null,
      utmMedium: input.utmMedium ?? null,
      utmCampaign: input.utmCampaign ?? null,
      device: input.device ?? null,
      browser: input.browser ?? null,
      country: input.country ?? null,
      aiAssisted: input.aiAssisted ?? false,
      conciergeSessionId: input.conciergeSessionId ?? null,
      attributionModel: input.attributionModel ?? "last_touch",
      dedupeKey: dedupeKey ?? null,
      metadata: input.metadata ?? null,
    }).onConflictDoNothing().returning({ id: revenueIntelligenceEvents.id });
    return { inserted: rows.length > 0 };
  }

  // Full revenue KPI summary computed entirely in SQL (count/sum FILTER,
  // GROUP BY, date_trunc) — never materializes event rows in Node, per the
  // Phase 69 bounded-reads discipline. All monetary math is integer cents.
  async getRevenueIntelSummary(): Promise<RevenueIntelSummary> {
    // Closed constant list (shared/schema.ts) — safe to inline via sql.raw.
    const earnFilter = sql.raw(`event_type IN (${REVENUE_EARNING_EVENTS.map((e) => `'${e}'`).join(", ")})`);

    // 1. One-pass KPI aggregates.
    const kpiRes = await db.execute(sql`
      SELECT
        coalesce(sum(amount_cents) FILTER (WHERE ${earnFilter}), 0)::bigint AS total_cents,
        coalesce(sum(amount_cents) FILTER (WHERE ${earnFilter} AND occurred_at >= date_trunc('day', now())), 0)::bigint AS today_cents,
        coalesce(sum(amount_cents) FILTER (WHERE ${earnFilter} AND occurred_at >= now() - interval '7 days'), 0)::bigint AS last7_cents,
        coalesce(sum(amount_cents) FILTER (WHERE ${earnFilter} AND occurred_at >= now() - interval '30 days'), 0)::bigint AS last30_cents,
        coalesce(sum(amount_cents) FILTER (WHERE ${earnFilter} AND occurred_at >= date_trunc('month', now())), 0)::bigint AS month_cents,
        coalesce(sum(amount_cents) FILTER (WHERE event_type = 'payment_completed'), 0)::bigint AS paid_cents,
        count(*) FILTER (WHERE event_type = 'payment_completed')::int AS paid_orders,
        count(distinct coalesce(stripe_session_id, 'row-' || id::text)) FILTER (WHERE event_type = 'payment_completed')::int AS paid_customers,
        coalesce(sum(amount_cents) FILTER (WHERE event_type = 'payment_refunded'), 0)::bigint AS refund_cents,
        count(*) FILTER (WHERE event_type = 'payment_refunded')::int AS refund_count,
        count(*) FILTER (WHERE event_type = 'payment_failed')::int AS failed_count,
        coalesce(sum(amount_cents) FILTER (WHERE ${earnFilter} AND ai_assisted), 0)::bigint AS ai_cents,
        count(*) FILTER (WHERE ${earnFilter} AND ai_assisted)::int AS ai_count,
        coalesce(sum(amount_cents) FILTER (WHERE event_type = 'opportunity_created'), 0)::bigint AS opp_created_cents,
        coalesce(sum(amount_cents) FILTER (WHERE event_type = 'opportunity_won'), 0)::bigint AS opp_won_cents,
        coalesce(sum(amount_cents) FILTER (WHERE event_type = 'opportunity_lost'), 0)::bigint AS opp_lost_cents,
        count(*) FILTER (WHERE ${earnFilter} AND (utm_source IS NULL OR utm_source = '') AND (referrer IS NULL OR referrer = ''))::int AS missing_attr
      FROM revenue_intelligence_events
    `);
    const k: any = (kpiRes as any)?.rows?.[0] ?? {};
    const n = (v: unknown) => Number(v ?? 0);

    const totalCents = n(k.total_cents);
    const refundCents = n(k.refund_cents);
    const paidOrders = n(k.paid_orders);
    const paidCustomers = n(k.paid_customers);
    const netCents = totalCents - refundCents;

    // 2. Denominators from existing exact-count helpers (SQL COUNT, no row loads).
    const visitTotals = await this.getVisitTotals();
    const chatTotals = await this.getChatTotals();
    const denomRes = await db.execute(sql`
      SELECT
        (SELECT count(*)::int FROM bookings) AS booking_count,
        (SELECT count(distinct session_id)::int FROM strategy_funnel_events WHERE session_id IS NOT NULL) AS funnel_sessions
    `);
    const dRow: any = (denomRes as any)?.rows?.[0] ?? {};
    const visitors = visitTotals.total;
    const leads = chatTotals.leadsTotal;
    const bookingCount = n(dRow.booking_count);
    const funnelSessions = n(dRow.funnel_sessions);

    const per = (cents: number, den: number): number | null => (den > 0 ? Math.round(cents / den) : null);
    const pctCapped = (num: number, den: number): number | null =>
      den > 0 ? Math.min(100, Math.max(0, Math.round((num / den) * 1000) / 10)) : null;

    // 3. Breakdowns (earning events only; bounded GROUP BY, top 10 by revenue).
    // Every expr below is an internal constant — safe to inline via sql.raw.
    const breakdown = async (expr: string): Promise<RevenueBreakdownItem[]> => {
      const res = await db.execute(sql`
        SELECT ${sql.raw(expr)} AS name,
               coalesce(sum(amount_cents), 0)::bigint AS total_cents,
               count(*)::int AS count
        FROM revenue_intelligence_events
        WHERE ${earnFilter} AND ${sql.raw(expr)} IS NOT NULL AND ${sql.raw(expr)} <> ''
        GROUP BY ${sql.raw(expr)}
        ORDER BY sum(amount_cents) DESC NULLS LAST
        LIMIT 10
      `);
      const rows: any[] = (res as any)?.rows ?? [];
      return rows.map((r) => ({ name: String(r.name), totalCents: n(r.total_cents), count: n(r.count) }));
    };
    const bySource = await breakdown("revenue_source");
    const byUtmSource = await breakdown("utm_source");
    const byCampaign = await breakdown("utm_campaign");
    const byPage = await breakdown("page");
    const byOffer = await breakdown("coalesce(metadata->>'offer', product_name)");
    const byProduct = await breakdown("product_name");
    const byPlan = await breakdown("plan_name");
    const byDevice = await breakdown("device");
    const byBrowser = await breakdown("browser");

    // 4. Daily (30d) / weekly (12w) / monthly (12m) trends. trunc unit is a
    // closed union — inline via sql.raw so SELECT and GROUP BY share one
    // expression (parameterized $1 in both → PG 42803).
    const trend = async (trunc: "day" | "week" | "month", interval: string): Promise<RevenueTrendBucket[]> => {
      const truncExpr = sql.raw(`date_trunc('${trunc}', occurred_at)`);
      const res = await db.execute(sql`
        SELECT to_char(${truncExpr}, 'YYYY-MM-DD') AS bucket,
          coalesce(sum(amount_cents) FILTER (WHERE ${earnFilter}), 0)::bigint AS gross_cents,
          coalesce(sum(amount_cents) FILTER (WHERE event_type = 'payment_refunded'), 0)::bigint AS refund_cents,
          count(*) FILTER (WHERE event_type = 'payment_completed')::int AS payments
        FROM revenue_intelligence_events
        WHERE occurred_at >= now() - ${sql.raw(`interval '${interval}'`)}
        GROUP BY ${truncExpr}
        ORDER BY ${truncExpr}
      `);
      const rows: any[] = (res as any)?.rows ?? [];
      return rows.map((r) => {
        const gross = n(r.gross_cents);
        const refund = n(r.refund_cents);
        return { bucket: String(r.bucket), grossCents: gross, refundCents: refund, netCents: gross - refund, payments: n(r.payments) };
      });
    };
    const daily = await trend("day", "30 days");
    const weekly = await trend("week", "12 weeks");
    const monthly = await trend("month", "12 months");

    // 5. Economic funnel: visitors → leads → bookings → paid customers.
    const funnelDefs: { key: RevenueFunnelStage["key"]; label: string; count: number }[] = [
      { key: "visitors", label: "Visitors", count: visitors },
      { key: "leads", label: "Leads", count: leads },
      { key: "bookings", label: "Bookings", count: bookingCount },
      { key: "paid", label: "Paid Customers", count: paidCustomers },
    ];
    const revenueFunnel: RevenueFunnelStage[] = funnelDefs.map((s, i) => {
      if (i === 0) return { ...s, conversionPct: null, dropOffPct: null };
      const conversionPct = pctCapped(s.count, funnelDefs[i - 1].count);
      return {
        ...s,
        conversionPct,
        dropOffPct: conversionPct === null ? null : Math.min(100, Math.max(0, Math.round((100 - conversionPct) * 10) / 10)),
      };
    });

    // 6. Integrity diagnostics.
    const diagRes = await db.execute(sql`
      SELECT
        (SELECT count(*)::int FROM (
          SELECT stripe_session_id FROM revenue_intelligence_events
          WHERE event_type = 'payment_completed' AND stripe_session_id IS NOT NULL
          GROUP BY stripe_session_id HAVING count(*) > 1
        ) dup) AS duplicate_payment_groups,
        (SELECT count(*)::int FROM orders o
          WHERE o.status = 'paid' AND o.stripe_session_id IS NOT NULL
            AND NOT EXISTS (
              SELECT 1 FROM revenue_intelligence_events r
              WHERE r.event_type = 'payment_completed'
                AND r.stripe_session_id = o.stripe_session_id
            )) AS unmatched_paid_orders,
        (SELECT count(*)::int FROM (
          SELECT
            max(CASE event_name
              WHEN 'strategy_page_view'   THEN 1
              WHEN 'pricing_view'         THEN 2
              WHEN 'pricing_section_view' THEN 2
              WHEN 'plan_selected'        THEN 3
              WHEN 'checkout_started'     THEN 4
              WHEN 'checkout_completed'   THEN 5
              WHEN 'booking_completed'    THEN 6
              ELSE 0 END) AS furthest,
            bool_or(event_name = 'strategy_page_view') AS has_entry
          FROM strategy_funnel_events
          GROUP BY coalesce(session_id, 'anon-' || id::text)
        ) j WHERE furthest >= 2 AND NOT has_entry) AS out_of_order_sessions
    `);
    const diagRow: any = (diagRes as any)?.rows?.[0] ?? {};

    return {
      kpis: {
        totalRevenueCents: totalCents,
        revenueTodayCents: n(k.today_cents),
        revenueLast7dCents: n(k.last7_cents),
        revenueLast30dCents: n(k.last30_cents),
        revenueThisMonthCents: n(k.month_cents),
        averageOrderValueCents: paidOrders > 0 ? Math.round(n(k.paid_cents) / paidOrders) : null,
        paidOrderCount: paidOrders,
        refundTotalCents: refundCents,
        netRevenueCents: netCents,
        revenuePerVisitorCents: per(totalCents, visitors),
        revenuePerSessionCents: per(totalCents, funnelSessions),
        revenuePerLeadCents: per(totalCents, leads),
        visitorToRevenuePct: pctCapped(paidCustomers, visitors),
        leadToRevenuePct: pctCapped(paidCustomers, leads),
        bookingToRevenuePct: pctCapped(paidCustomers, bookingCount),
        aiAssistedRevenueCents: n(k.ai_cents),
        aiAssistedConversionCount: n(k.ai_count),
        pendingPipelineCents: Math.max(0, n(k.opp_created_cents) - n(k.opp_won_cents) - n(k.opp_lost_cents)),
        wonOpportunityCents: n(k.opp_won_cents),
        lostOpportunityCents: n(k.opp_lost_cents),
      },
      bySource,
      byUtmSource,
      byCampaign,
      byPage,
      byOffer,
      byProduct,
      byPlan,
      byDevice,
      byBrowser,
      daily,
      weekly,
      monthly,
      revenueFunnel,
      revenueFunnelNetCents: netCents,
      diagnostics: {
        duplicatePaymentGroups: n(diagRow.duplicate_payment_groups),
        unmatchedPaidOrders: n(diagRow.unmatched_paid_orders),
        outOfOrderFunnelSessions: n(diagRow.out_of_order_sessions),
        missingAttributionCount: n(k.missing_attr),
        failedPaymentCount: n(k.failed_count),
        refundCount: n(k.refund_count),
        refundTotalCents: refundCents,
      },
      attributionNote:
        "Attribution limitations: client events carry first-touch session attribution (UTM/referrer captured once per browser session); " +
        "server-recorded Stripe revenue uses last-touch identifiers available on the checkout session and may lack UTM data (counted under missing attribution). " +
        "Revenue per session uses tracked funnel sessions as the denominator; visitors are all-time homepage page views. " +
        "Bookings completed on Calendly are not linked to browser sessions, so booking-to-revenue conversion approximates via paid-customer counts. " +
        "Pending pipeline is opportunity_created minus won/lost values, floored at zero.",
      generatedAt: new Date().toISOString(),
    };
  }

  // ─── Phase 72.4: Search Intelligence & Authority Platform ─────────────────
  // Idempotent insert with SERVER-DERIVED dedupe keys only (clients can never
  // set or squat them): one search_landing per session, one view/read/complete
  // per session+content, one share per session+content+channel. The partial
  // unique index makes duplicate inserts no-ops. "anon" is the tracker's
  // storage-blocked fallback — skipped for dedupe (a shared key would collide
  // across unrelated storage-blocked visitors).
  async recordSearchIntelEvent(input: SearchIntelRequest): Promise<{ inserted: boolean }> {
    // Normalize identities at ingestion: zod trims, but an empty string must
    // never reach the DB — '' would act as ONE shared "real" session across
    // unrelated visitors, contaminating dedupe and cross-phase joins.
    const sessionId = input.sessionId?.trim() ? input.sessionId.trim() : null;
    const visitorId = input.visitorId?.trim() ? input.visitorId.trim() : null;
    const sid = sessionId && sessionId !== "anon" ? sessionId : null;
    let dedupeKey: string | null = null;
    if (sid) {
      if (input.event === "search_landing") {
        dedupeKey = `sil:landing:${sid}`;
      } else if (input.contentSlug) {
        dedupeKey = input.event === "content_share"
          ? `sil:share:${sid}:${input.contentSlug}:${input.shareChannel ?? "any"}`
          : `sil:${input.event}:${sid}:${input.contentSlug}`;
      }
    }
    const rows = await db.insert(searchIntelligenceEvents).values({
      eventName: input.event,
      trafficSource: input.trafficSource ?? null,
      referrerHost: input.referrerHost ? input.referrerHost.toLowerCase() : null,
      landingPath: input.landingPath ?? null,
      contentSlug: input.contentSlug ?? null,
      contentType: input.contentType ?? null,
      readPercent: input.readPercent ?? null,
      dwellSeconds: input.dwellSeconds ?? null,
      shareChannel: input.shareChannel ?? null,
      sessionId,
      visitorId,
      page: input.page ?? null,
      utmSource: input.utmSource ?? null,
      utmMedium: input.utmMedium ?? null,
      utmCampaign: input.utmCampaign ?? null,
      device: input.device ?? null,
      browser: input.browser ?? null,
      dedupeKey,
      metadata: input.metadata ?? null,
    }).onConflictDoNothing().returning({ id: searchIntelligenceEvents.id });
    return { inserted: rows.length > 0 };
  }

  // Full search & authority summary computed entirely in SQL (count FILTER,
  // GROUP BY, date_trunc, window max) — never materializes event rows in Node,
  // per the Phase 69 bounded-reads discipline. Cross-phase joins (72.2 funnel,
  // 72.3 revenue) are by browser session id; monetary math is integer cents.
  async getSearchIntelSummary(): Promise<SearchIntelSummary> {
    const n = (v: unknown) => Number(v ?? 0);
    const pctCapped = (num: number, den: number): number | null =>
      den > 0 ? Math.min(100, Math.max(0, Math.round((num / den) * 1000) / 10)) : null;
    // Closed constant lists (shared/schema.ts) — safe to inline via sql.raw.
    const organicFilter = sql.raw(`traffic_source IN (${ORGANIC_SEARCH_SOURCES.map((s) => `'${s}'`).join(", ")})`);
    const earnFilter = sql.raw(`event_type IN (${REVENUE_EARNING_EVENTS.map((e) => `'${e}'`).join(", ")})`);
    // One anonymous "session" per row for storage-blocked visitors — never
    // merge unrelated 'anon' visitors into a single session.
    const sessExpr = sql.raw(`(CASE WHEN session_id IS NULL OR session_id IN ('anon', '') THEN 'row-' || id::text ELSE session_id END)`);

    // 1. One-pass landing/engagement counters.
    const kpiRes = await db.execute(sql`
      SELECT
        count(*) FILTER (WHERE event_name = 'search_landing' AND created_at >= date_trunc('day', now()))::int AS landings_today,
        count(*) FILTER (WHERE event_name = 'search_landing' AND created_at >= now() - interval '7 days')::int AS landings_7d,
        count(*) FILTER (WHERE event_name = 'search_landing' AND created_at >= now() - interval '30 days')::int AS landings_30d,
        count(*) FILTER (WHERE event_name = 'search_landing' AND (session_id IS NULL OR session_id IN ('anon', '')))::int AS landings_without_session,
        count(*) FILTER (WHERE event_name = 'content_view')::int AS content_views,
        count(*) FILTER (WHERE event_name = 'content_read')::int AS content_reads,
        count(*) FILTER (WHERE event_name = 'content_complete')::int AS content_completes,
        count(*) FILTER (WHERE event_name = 'content_share')::int AS content_shares
      FROM search_intelligence_events
    `);
    const k: any = (kpiRes as any)?.rows?.[0] ?? {};

    // 2. Avg max scroll depth per viewing session+content pair (pairs with no
    // measured depth count as 0 — milestones only fire at ≥50%).
    const depthRes = await db.execute(sql`
      SELECT round(avg(coalesce(max_pct, 0)))::int AS avg_read
      FROM (
        SELECT max(read_percent) AS max_pct
        FROM search_intelligence_events
        WHERE content_slug IS NOT NULL
          AND event_name IN ('content_view', 'content_read', 'content_complete')
        GROUP BY content_slug, ${sessExpr}
      ) m
    `);
    const avgReadRaw = (depthRes as any)?.rows?.[0]?.avg_read;

    // 3. Per-source sessions + cross-phase outcomes — the single source of
    // truth for source KPIs. Dedupe guarantees ≤1 landing per real session.
    const srcRes = await db.execute(sql`
      WITH landing_sessions AS (
        SELECT session_id, min(traffic_source) AS traffic_source
        FROM search_intelligence_events
        WHERE event_name = 'search_landing' AND session_id IS NOT NULL AND session_id NOT IN ('anon', '')
        GROUP BY session_id
      ),
      funnel_sessions AS (
        SELECT DISTINCT session_id FROM strategy_funnel_events WHERE session_id IS NOT NULL
      ),
      revenue_by_session AS (
        SELECT session_id, coalesce(sum(amount_cents) FILTER (WHERE ${earnFilter}), 0)::bigint AS earn_cents
        FROM revenue_intelligence_events
        WHERE session_id IS NOT NULL
        GROUP BY session_id
      )
      SELECT ls.traffic_source AS source,
             count(*)::int AS sessions,
             count(f.session_id)::int AS funnel_sessions,
             count(r.session_id)::int AS revenue_sessions,
             coalesce(sum(r.earn_cents), 0)::bigint AS revenue_cents
      FROM landing_sessions ls
      LEFT JOIN funnel_sessions f ON f.session_id = ls.session_id
      LEFT JOIN revenue_by_session r ON r.session_id = ls.session_id
      GROUP BY ls.traffic_source
    `);
    const srcRows: any[] = (srcRes as any)?.rows ?? [];
    const srcMap = new Map<string, { sessions: number; funnel: number; revenue: number; cents: number }>();
    for (const r of srcRows) {
      srcMap.set(String(r.source), {
        sessions: n(r.sessions),
        funnel: n(r.funnel_sessions),
        revenue: n(r.revenue_sessions),
        cents: n(r.revenue_cents),
      });
    }
    const attributedSessions = Array.from(srcMap.values()).reduce((a, r) => a + r.sessions, 0);
    const sources: TrafficSourceBreakdownItem[] = SEARCH_TRAFFIC_SOURCES.map((s) => {
      const r = srcMap.get(s);
      return {
        source: s,
        sessions: r?.sessions ?? 0,
        sharePct: pctCapped(r?.sessions ?? 0, attributedSessions),
        funnelSessions: r?.funnel ?? 0,
        revenueSessions: r?.revenue ?? 0,
        attributedRevenueCents: r?.cents ?? 0,
      };
    });
    const organicSet = new Set<string>(ORGANIC_SEARCH_SOURCES as readonly string[]);
    const organicSessions = sources.filter((s) => organicSet.has(s.source)).reduce((a, s) => a + s.sessions, 0);
    const sessionsOf = (src: string) => srcMap.get(src)?.sessions ?? 0;
    const searchToFunnelSessions = sources.reduce((a, s) => a + s.funnelSessions, 0);
    const searchToRevenueSessions = sources.reduce((a, s) => a + s.revenueSessions, 0);
    const attributedRevenueCents = sources.reduce((a, s) => a + s.attributedRevenueCents, 0);

    // 4. Bounded top-10 lists. Every expr is an internal constant → sql.raw.
    const topList = async (expr: string): Promise<SearchTopItem[]> => {
      const res = await db.execute(sql`
        SELECT ${sql.raw(expr)} AS name, count(*)::int AS count
        FROM search_intelligence_events
        WHERE event_name = 'search_landing' AND ${sql.raw(expr)} IS NOT NULL AND ${sql.raw(expr)} <> ''
        GROUP BY ${sql.raw(expr)}
        ORDER BY count(*) DESC
        LIMIT 10
      `);
      const rows: any[] = (res as any)?.rows ?? [];
      return rows.map((r) => ({ name: String(r.name), count: n(r.count) }));
    };
    const topReferrerHosts = await topList("referrer_host");
    const topLandingPaths = await topList("landing_path");
    const topCampaigns = await topList("utm_campaign");

    // 5. Content Authority Index — transparent first-party engagement score
    // (reach/depth/completion/amplification), capped 0–100, computed fully in
    // SQL. This is NOT third-party domain authority.
    const authRes = await db.execute(sql`
      WITH per_session AS (
        SELECT content_slug,
               max(content_type) AS content_type,
               bool_or(event_name = 'content_view') AS viewed,
               bool_or(event_name = 'content_read') AS did_read,
               bool_or(event_name = 'content_complete') AS completed,
               count(*) FILTER (WHERE event_name = 'content_share')::int AS shares,
               coalesce(max(read_percent), 0) AS max_pct
        FROM search_intelligence_events
        WHERE content_slug IS NOT NULL
        GROUP BY content_slug, ${sessExpr}
      ),
      per_content AS (
        SELECT content_slug,
               max(content_type) AS content_type,
               count(*) FILTER (WHERE viewed)::int AS views,
               count(*) FILTER (WHERE did_read)::int AS reads,
               count(*) FILTER (WHERE completed)::int AS completes,
               coalesce(sum(shares), 0)::int AS shares,
               coalesce(round(avg(max_pct) FILTER (WHERE viewed)), 0)::int AS avg_pct
        FROM per_session
        GROUP BY content_slug
      )
      SELECT content_slug, content_type, views, reads, completes, shares, avg_pct,
        least(100, greatest(0, round(100 * (
            0.25 * coalesce(ln((1 + views)::numeric) / nullif(ln((1 + max(views) OVER ())::numeric), 0), 0)
          + 0.35 * (avg_pct::numeric / 100.0)
          + 0.25 * coalesce(completes::numeric / nullif(views, 0), 0)
          + 0.15 * coalesce(ln((1 + shares)::numeric) / nullif(ln((1 + max(shares) OVER ())::numeric), 0), 0)
        ))))::int AS authority_index
      FROM per_content
      ORDER BY authority_index DESC, views DESC, content_slug ASC
      LIMIT 20
    `);
    const authRows: any[] = (authRes as any)?.rows ?? [];
    const contentAuthority: ContentAuthorityItem[] = authRows.map((r) => {
      const views = n(r.views);
      return {
        slug: String(r.content_slug),
        contentType: r.content_type ? String(r.content_type) : null,
        views,
        reads: n(r.reads),
        completes: n(r.completes),
        shares: n(r.shares),
        avgReadPercent: views > 0 ? n(r.avg_pct) : null,
        completionRatePct: pctCapped(n(r.completes), views),
        authorityIndex: n(r.authority_index),
      };
    });

    // 6. Daily (30d) / weekly (12w) / monthly (12m) trends. trunc unit is a
    // closed union — inline via sql.raw so SELECT and GROUP BY share one
    // expression (parameterized $1 in both → PG 42803).
    const trend = async (trunc: "day" | "week" | "month", interval: string): Promise<SearchTrendBucket[]> => {
      const truncExpr = sql.raw(`date_trunc('${trunc}', created_at)`);
      const res = await db.execute(sql`
        SELECT to_char(${truncExpr}, 'YYYY-MM-DD') AS bucket,
          count(*) FILTER (WHERE event_name = 'search_landing')::int AS landings,
          count(*) FILTER (WHERE event_name = 'search_landing' AND ${organicFilter})::int AS organic,
          count(*) FILTER (WHERE event_name = 'search_landing' AND traffic_source = 'ai_assistant')::int AS ai,
          count(*) FILTER (WHERE event_name = 'content_view')::int AS content_views
        FROM search_intelligence_events
        WHERE created_at >= now() - ${sql.raw(`interval '${interval}'`)}
        GROUP BY ${truncExpr}
        ORDER BY ${truncExpr}
      `);
      const rows: any[] = (res as any)?.rows ?? [];
      return rows.map((r) => ({
        bucket: String(r.bucket),
        landings: n(r.landings),
        organic: n(r.organic),
        aiAssistant: n(r.ai),
        contentViews: n(r.content_views),
      }));
    };
    const daily = await trend("day", "30 days");
    const weekly = await trend("week", "12 weeks");
    const monthly = await trend("month", "12 months");

    // 7. Content footprint (published catalog vs tracked engagement).
    const footRes = await db.execute(sql`
      SELECT
        (SELECT count(*)::int FROM blog_posts WHERE published) AS published_posts,
        (SELECT count(distinct content_slug)::int FROM search_intelligence_events WHERE content_slug IS NOT NULL) AS tracked_content,
        (SELECT count(*)::int FROM blog_posts b
          WHERE b.published AND NOT EXISTS (
            SELECT 1 FROM search_intelligence_events s
            WHERE s.event_name = 'content_view' AND s.content_slug = 'blog/' || b.slug
          )) AS never_viewed
    `);
    const f: any = (footRes as any)?.rows?.[0] ?? {};

    // 8. Integrity + integration-coverage diagnostics.
    const diagRes = await db.execute(sql`
      SELECT
        (SELECT count(*)::int FROM (
          SELECT session_id FROM search_intelligence_events
          WHERE event_name = 'search_landing' AND session_id IS NOT NULL AND session_id NOT IN ('anon', '')
          GROUP BY session_id HAVING count(*) > 1
        ) d) AS duplicate_landing_groups,
        (SELECT count(distinct c.session_id)::int FROM search_intelligence_events c
          WHERE c.content_slug IS NOT NULL AND c.session_id IS NOT NULL AND c.session_id NOT IN ('anon', '')
            AND NOT EXISTS (
              SELECT 1 FROM search_intelligence_events l
              WHERE l.event_name = 'search_landing' AND l.session_id = c.session_id
            )) AS content_no_landing,
        (SELECT count(distinct referrer_host)::int FROM search_intelligence_events
          WHERE traffic_source = 'referral' AND referrer_host IS NOT NULL) AS referral_hosts,
        (SELECT count(distinct session_id)::int FROM strategy_funnel_events WHERE session_id IS NOT NULL) AS funnel_sessions_total,
        (SELECT count(distinct fe.session_id)::int FROM strategy_funnel_events fe
          WHERE fe.session_id IS NOT NULL AND EXISTS (
            SELECT 1 FROM search_intelligence_events l
            WHERE l.event_name = 'search_landing' AND l.session_id = fe.session_id
          )) AS funnel_sessions_attributed,
        (SELECT count(*)::int FROM revenue_intelligence_events) AS revenue_events_total,
        (SELECT count(*)::int FROM revenue_intelligence_events WHERE session_id IS NOT NULL AND session_id <> '') AS revenue_events_with_session
    `);
    const d: any = (diagRes as any)?.rows?.[0] ?? {};

    const contentViews = n(k.content_views);
    const contentCompletes = n(k.content_completes);

    return {
      kpis: {
        attributedSessions,
        organicSessions,
        aiAssistantSessions: sessionsOf("ai_assistant"),
        socialSessions: sessionsOf("social"),
        emailSessions: sessionsOf("email"),
        paidSessions: sessionsOf("paid"),
        referralSessions: sessionsOf("referral"),
        directSessions: sessionsOf("direct"),
        organicSharePct: pctCapped(organicSessions, attributedSessions),
        aiSharePct: pctCapped(sessionsOf("ai_assistant"), attributedSessions),
        landingsToday: n(k.landings_today),
        landingsLast7d: n(k.landings_7d),
        landingsLast30d: n(k.landings_30d),
        contentViews,
        contentReads: n(k.content_reads),
        contentCompletes,
        contentShares: n(k.content_shares),
        avgReadPercent: avgReadRaw === null || avgReadRaw === undefined ? null : n(avgReadRaw),
        contentCompletionRatePct: pctCapped(contentCompletes, contentViews),
        searchToFunnelSessions,
        searchToFunnelRatePct: pctCapped(searchToFunnelSessions, attributedSessions),
        searchToRevenueSessions,
        searchToRevenueRatePct: pctCapped(searchToRevenueSessions, attributedSessions),
        attributedRevenueCents,
      },
      sources,
      topReferrerHosts,
      topLandingPaths,
      topCampaigns,
      contentAuthority,
      authorityFormula:
        "authorityIndex = round(100 × (0.25·reach + 0.35·depth + 0.25·completion + 0.15·amplification)); " +
        "reach = ln(1+views)/ln(1+maxViews), depth = avgReadPercent/100, completion = completes/views, " +
        "amplification = ln(1+shares)/ln(1+maxShares); capped 0–100. First-party engagement authority only.",
      daily,
      weekly,
      monthly,
      footprint: {
        publishedBlogPosts: n(f.published_posts),
        trackedContentPages: n(f.tracked_content),
        publishedNeverViewed: n(f.never_viewed),
      },
      diagnostics: {
        duplicateLandingGroups: n(d.duplicate_landing_groups),
        landingsWithoutSession: n(k.landings_without_session),
        contentSessionsWithoutLanding: n(d.content_no_landing),
        referralHostCount: n(d.referral_hosts),
        funnelJoinCoveragePct: pctCapped(n(d.funnel_sessions_attributed), n(d.funnel_sessions_total)),
        revenueEventsWithSessionPct: pctCapped(n(d.revenue_events_with_session), n(d.revenue_events_total)),
      },
      attributionNote:
        "Attribution limitations: landing classification is first-party and referrer/UTM-based — search engines never pass " +
        "keyword-level queries in referrers (query data requires Google Search Console), many AI assistants strip referrers " +
        "entirely (ai_assistant is an undercount), and bots/no-JS visits are invisible. The Authority Index is a transparent " +
        "first-party engagement score — NOT third-party domain authority or backlink data. Revenue joins use browser session " +
        "ids: server-recorded Stripe webhook events usually carry no session id, so search-attributed revenue is a lower " +
        "bound (see revenue session coverage). Sessions predating Phase 72.4 have no landing events.",
      generatedAt: new Date().toISOString(),
    };
  }

  // ── Phase 72.4R — Search Console snapshot storage ─────────────────────────

  async createGscSyncRun(input: { source: string; daysRequested: number | null }): Promise<number | null> {
    // Sweep stale runs first so a crashed sync can never wedge the single-run
    // slot (partial unique index allows at most ONE 'running' row).
    await db.execute(sql`
      UPDATE gsc_sync_runs SET status = 'error', finished_at = NOW(),
             error_text = 'run marked stale — never finished (process restart or crash)'
      WHERE status = 'running' AND started_at <= NOW() - INTERVAL '10 minutes'
    `);
    try {
      const [row] = await db.insert(gscSyncRuns).values({
        source: input.source,
        daysRequested: input.daysRequested,
        status: "running",
      }).returning({ id: gscSyncRuns.id });
      return row.id;
    } catch (err) {
      // 23505 on gsc_sync_runs_single_running_uq → a concurrent sync won the
      // race; report conflict instead of throwing (route maps this to 409).
      const code = (err as { code?: string })?.code
        ?? (err as { cause?: { code?: string } })?.cause?.code;
      if (code === "23505") return null;
      throw err;
    }
  }

  async finishGscSyncRun(id: number, patch: GscSyncRunPatch): Promise<boolean> {
    // A watchdog can reap a crashed run while its old worker is still alive.
    // Only the holder of a still-running row may publish a terminal result.
    const rows = await db.update(gscSyncRuns).set({
      status: patch.status,
      finishedAt: new Date(),
      startDate: patch.startDate ?? null,
      endDate: patch.endDate ?? null,
      queryRows: patch.queryRows ?? 0,
      pageRows: patch.pageRows ?? 0,
      dimensionRows: patch.dimensionRows ?? 0,
      queryPageRows: patch.queryPageRows ?? 0,
      errorText: patch.errorText ?? null,
      detail: patch.detail ?? null,
    }).where(and(eq(gscSyncRuns.id, id), eq(gscSyncRuns.status, "running")))
      .returning({ id: gscSyncRuns.id });
    return rows.length === 1;
  }

  async hasActiveGscSyncRun(): Promise<boolean> {
    const rows = await db.select({ id: gscSyncRuns.id }).from(gscSyncRuns)
      .where(sql`${gscSyncRuns.status} = 'running' AND ${gscSyncRuns.startedAt} > NOW() - INTERVAL '10 minutes'`)
      .limit(1);
    return rows.length > 0;
  }

  async upsertGscQueryRows(rows: GscQueryUpsertRow[]): Promise<number> {
    const dedup = new Map<string, GscQueryUpsertRow>();
    for (const r of rows) dedup.set(`${r.date}\u0000${r.query}`, r);
    let count = 0;
    for (const batch of chunkRows(Array.from(dedup.values()), 500)) {
      await db.insert(gscQueryDaily).values(batch).onConflictDoUpdate({
        target: [gscQueryDaily.date, gscQueryDaily.query],
        set: {
          clicks: sql`excluded.clicks`,
          impressions: sql`excluded.impressions`,
          ctr: sql`excluded.ctr`,
          position: sql`excluded."position"`,
          importedAt: sql`NOW()`,
        },
      });
      count += batch.length;
    }
    return count;
  }

  async upsertGscPageRows(rows: GscPageUpsertRow[]): Promise<number> {
    const dedup = new Map<string, GscPageUpsertRow>();
    for (const r of rows) dedup.set(`${r.date}\u0000${r.page}`, r);
    let count = 0;
    for (const batch of chunkRows(Array.from(dedup.values()), 500)) {
      await db.insert(gscPageDaily).values(batch).onConflictDoUpdate({
        target: [gscPageDaily.date, gscPageDaily.page],
        set: {
          clicks: sql`excluded.clicks`,
          impressions: sql`excluded.impressions`,
          ctr: sql`excluded.ctr`,
          position: sql`excluded."position"`,
          importedAt: sql`NOW()`,
        },
      });
      count += batch.length;
    }
    return count;
  }

  async upsertGscDimensionRows(rows: GscDimensionUpsertRow[]): Promise<number> {
    const dedup = new Map<string, GscDimensionUpsertRow>();
    for (const r of rows) dedup.set(`${r.date}\u0000${r.dimension}\u0000${r.key}`, r);
    let count = 0;
    for (const batch of chunkRows(Array.from(dedup.values()), 500)) {
      await db.insert(gscDimensionDaily).values(batch).onConflictDoUpdate({
        target: [gscDimensionDaily.date, gscDimensionDaily.dimension, gscDimensionDaily.key],
        set: {
          clicks: sql`excluded.clicks`,
          impressions: sql`excluded.impressions`,
          ctr: sql`excluded.ctr`,
          position: sql`excluded."position"`,
          importedAt: sql`NOW()`,
        },
      });
      count += batch.length;
    }
    return count;
  }

  async upsertGscQueryPages(rows: GscQueryPageUpsertRow[], windowStart: string | null, windowEnd: string | null): Promise<number> {
    const dedup = new Map<string, GscQueryPageUpsertRow>();
    for (const r of rows) dedup.set(`${r.query}\u0000${r.page}`, r);
    let count = 0;
    for (const batch of chunkRows(Array.from(dedup.values()), 500)) {
      await db.insert(gscQueryPages).values(batch.map((r) => ({
        query: r.query,
        page: r.page,
        clicks: r.clicks,
        impressions: r.impressions,
        windowStart,
        windowEnd,
      }))).onConflictDoUpdate({
        target: [gscQueryPages.query, gscQueryPages.page],
        set: {
          clicks: sql`excluded.clicks`,
          impressions: sql`excluded.impressions`,
          windowStart: sql`excluded.window_start`,
          windowEnd: sql`excluded.window_end`,
          importedAt: sql`NOW()`,
        },
      });
      count += batch.length;
    }
    return count;
  }

  private toGscRunInfo(r: GscSyncRun): GscRunInfo {
    return {
      id: r.id,
      status: r.status,
      source: r.source,
      startedAt: r.startedAt.toISOString(),
      finishedAt: r.finishedAt ? r.finishedAt.toISOString() : null,
      daysRequested: r.daysRequested,
      startDate: r.startDate,
      endDate: r.endDate,
      queryRows: r.queryRows,
      pageRows: r.pageRows,
      dimensionRows: r.dimensionRows,
      queryPageRows: r.queryPageRows,
      errorText: r.errorText,
      notes: Array.isArray((r.detail as Record<string, unknown> | null)?.notes)
        ? ((r.detail as Record<string, unknown>).notes as unknown[]).filter((n): n is string => typeof n === "string")
        : null,
    };
  }

  async getSearchConsoleStatusData(): Promise<SearchConsoleStatusData> {
    const recent = await db.select().from(gscSyncRuns).orderBy(desc(gscSyncRuns.startedAt)).limit(10);
    const lastSuccessRows = await db.select().from(gscSyncRuns)
      // PARTIAL imports are explicitly not a data anchor.  A complete,
      // successful snapshot is the only trustworthy dashboard baseline.
      .where(eq(gscSyncRuns.status, "success"))
      .orderBy(desc(gscSyncRuns.startedAt)).limit(1);
    const countsRes = await db.execute(sql`
      SELECT
        (SELECT COUNT(*)::int FROM gsc_query_daily) AS query_rows,
        (SELECT COUNT(*)::int FROM gsc_page_daily) AS page_rows,
        (SELECT MAX("date")::text FROM gsc_query_daily) AS data_through
    `);
    const counts = (countsRes.rows[0] ?? {}) as { query_rows?: number; page_rows?: number; data_through?: string | null };
    const lastSuccess = lastSuccessRows[0];
    return {
      lastRun: recent[0] ? this.toGscRunInfo(recent[0]) : null,
      lastSuccessfulSyncAt: lastSuccess?.finishedAt ? lastSuccess.finishedAt.toISOString() : null,
      dataThrough: counts.data_through ?? null,
      totalQueryRows: Number(counts.query_rows ?? 0),
      totalPageRows: Number(counts.page_rows ?? 0),
      recentRuns: recent.map((r) => this.toGscRunInfo(r)),
    };
  }

  /** A complete run is the sole analytics anchor; partial/error rows never move dashboard windows. */
  private async getSuccessfulGscEndDate(): Promise<string | null> {
    const rows = await db.select({ endDate: gscSyncRuns.endDate }).from(gscSyncRuns)
      .where(and(eq(gscSyncRuns.status, "success"), sql`${gscSyncRuns.endDate} IS NOT NULL`))
      .orderBy(desc(gscSyncRuns.startedAt)).limit(1);
    return rows[0]?.endDate ?? null;
  }

  async getGscWindowTotals(windowDays: number): Promise<{ current: GscWindowTotals; previous: GscWindowTotals; windowDays: number } | null> {
    const win = clampWindowDays(windowDays);
    const endDate = await this.getSuccessfulGscEndDate();
    if (!endDate) return null;
    // win is a clamped internal integer (closed constant) — safe to inline;
    // avoids the parameterized-GROUP-BY expression mismatch trap.
    const W = sql.raw(String(win));
    const W2 = sql.raw(String(win * 2));
    const res = await db.execute(sql`
      SELECT
        CASE WHEN "date" > ${endDate}::date - ${W} THEN 'current' ELSE 'previous' END AS period,
        COALESCE(SUM(clicks), 0)::int AS clicks,
        COALESCE(SUM(impressions), 0)::int AS impressions,
        CASE WHEN SUM(impressions) > 0 THEN SUM("position" * impressions) / SUM(impressions) END AS avg_pos
      FROM gsc_query_daily
        WHERE "date" > ${endDate}::date - ${W2} AND "date" <= ${endDate}::date
      GROUP BY 1
    `);
    const rows = res.rows as Array<{ period: string; clicks: number; impressions: number; avg_pos: number | null }>;
    if (rows.length === 0) return null;
    const build = (period: string): GscWindowTotals => {
      const r = rows.find((x) => x.period === period);
      const clicks = Number(r?.clicks ?? 0);
      const impressions = Number(r?.impressions ?? 0);
      return {
        clicks,
        impressions,
        ctrPct: impressions > 0 ? Math.round((clicks / impressions) * 10000) / 100 : null,
        avgPosition: r?.avg_pos == null ? null : Math.round(Number(r.avg_pos) * 10) / 10,
      };
    };
    return { current: build("current"), previous: build("previous"), windowDays: win };
  }

  async getQueryIntelligence(windowDays: number): Promise<QueryIntelligence | null> {
    const win = clampWindowDays(windowDays);
    const endDate = await this.getSuccessfulGscEndDate();
    if (!endDate) return null;
    const W = sql.raw(String(win));
    const W2 = sql.raw(String(win * 2));
    const res = await db.execute(sql`
      WITH cur AS (
        SELECT "query", SUM(clicks)::int AS clicks, SUM(impressions)::int AS impressions,
               CASE WHEN SUM(impressions) > 0 THEN SUM("position" * impressions) / SUM(impressions) END AS avg_pos
        FROM gsc_query_daily
        WHERE "date" > ${endDate}::date - ${W} AND "date" <= ${endDate}::date
        GROUP BY "query"
      ),
      prev AS (
        SELECT "query", SUM(clicks)::int AS clicks, SUM(impressions)::int AS impressions
        FROM gsc_query_daily
        WHERE "date" > ${endDate}::date - ${W2} AND "date" <= ${endDate}::date - ${W}
        GROUP BY "query"
      )
      SELECT COALESCE(c."query", p."query") AS query,
             COALESCE(c.clicks, 0) AS clicks,
             COALESCE(c.impressions, 0) AS impressions,
             c.avg_pos,
             COALESCE(p.clicks, 0) AS prev_clicks,
             COALESCE(p.impressions, 0) AS prev_impressions
      FROM cur c FULL OUTER JOIN prev p ON c."query" = p."query"
      WHERE COALESCE(c.impressions, 0) + COALESCE(p.impressions, 0) >= 3 OR COALESCE(c.clicks, 0) > 0
      ORDER BY COALESCE(c.impressions, 0) DESC
      LIMIT 2000
    `);
    const raw = res.rows as Array<{ query: string; clicks: number; impressions: number; avg_pos: number | null; prev_clicks: number; prev_impressions: number }>;
    if (raw.length === 0) return null;

    const items: QueryIntelItem[] = raw.map((r) => {
      const clicks = Number(r.clicks);
      const impressions = Number(r.impressions);
      const prevClicks = Number(r.prev_clicks);
      const prevImpressions = Number(r.prev_impressions);
      return {
        query: r.query,
        clicks,
        impressions,
        ctrPct: impressions > 0 ? Math.round((clicks / impressions) * 10000) / 100 : null,
        avgPosition: r.avg_pos == null ? null : Math.round(Number(r.avg_pos) * 10) / 10,
        prevClicks,
        prevImpressions,
        deltaClicks: clicks - prevClicks,
        deltaImpressions: impressions - prevImpressions,
        topPages: [],
      };
    });

    // Closed classification thresholds (documented in the payload).
    const topQueries = [...items]
      .filter((i) => i.impressions > 0 || i.clicks > 0)
      .sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions)
      .slice(0, 50);
    const emerging = items
      .filter((i) => i.impressions >= 10 && i.deltaImpressions > 0 &&
        (i.prevImpressions === 0 ? i.impressions >= 20 : i.impressions >= i.prevImpressions * 1.5))
      .sort((a, b) => b.deltaImpressions - a.deltaImpressions)
      .slice(0, 25);
    const declining = items
      .filter((i) => i.prevImpressions >= 20 && i.impressions <= i.prevImpressions * 0.5)
      .sort((a, b) => a.deltaImpressions - b.deltaImpressions)
      .slice(0, 25);
    const lowCtrHighImpressions = items
      .filter((i) => i.impressions >= 50 && (i.ctrPct ?? 0) < 1.5 && (i.avgPosition ?? 999) <= 30)
      .sort((a, b) => b.impressions - a.impressions)
      .slice(0, 25);
    const nearPageOne = items
      .filter((i) => i.avgPosition !== null && i.avgPosition >= 8 && i.avgPosition <= 14 && i.impressions >= 10)
      .sort((a, b) => b.impressions - a.impressions)
      .slice(0, 25);

    // Associated landing pages for every displayed query (top 2 each).
    const displayed = Array.from(new Set(
      [...topQueries, ...emerging, ...declining, ...lowCtrHighImpressions, ...nearPageOne].map((i) => i.query),
    )).slice(0, 200);
    if (displayed.length > 0) {
      const pageRes = await db.execute(sql`
        SELECT "query", page FROM (
          SELECT "query", page,
                 ROW_NUMBER() OVER (PARTITION BY "query" ORDER BY clicks DESC, impressions DESC) AS rn
          FROM gsc_query_pages
          WHERE "query" IN (${sql.join(displayed.map((q) => sql`${q}`), sql`, `)})
        ) t WHERE rn <= 2
      `);
      const byQuery = new Map<string, string[]>();
      for (const row of pageRes.rows as Array<{ query: string; page: string }>) {
        const path = row.page.replace(/^https?:\/\/[^/]+/i, "") || "/";
        if (!byQuery.has(row.query)) byQuery.set(row.query, []);
        byQuery.get(row.query)!.push(path);
      }
      for (const list of [topQueries, emerging, declining, lowCtrHighImpressions, nearPageOne]) {
        for (const item of list) item.topPages = byQuery.get(item.query) ?? [];
      }
    }

    const totals = await this.getGscWindowTotals(win);
    const zero: GscWindowTotals = { clicks: 0, impressions: 0, ctrPct: null, avgPosition: null };
    return {
      windowDays: win,
      totals: totals?.current ?? zero,
      prevTotals: totals?.previous ?? zero,
      topQueries,
      emerging,
      declining,
      lowCtrHighImpressions,
      nearPageOne,
      thresholds:
        "emerging: ≥10 impressions and ≥1.5× prior-window impressions (≥20 if new); " +
        "declining: prior ≥20 impressions and ≤0.5× current; " +
        "low CTR: ≥50 impressions, CTR <1.5%, avg position ≤30; " +
        "near page one: avg position 8–14 with ≥10 impressions",
    };
  }

  async getLandingPageIntelligence(windowDays: number): Promise<LandingPageIntelligence | null> {
    const win = clampWindowDays(windowDays);
    const endDate = await this.getSuccessfulGscEndDate();
    if (!endDate) return null;
    const W = sql.raw(String(win));
    const W2 = sql.raw(String(win * 2));
    // Closed internal constants only — never user input (sql.raw rule).
    const organicSrc = sql.raw(ORGANIC_SEARCH_SOURCES.map((s) => `'${s}'`).join(", "));
    const earning = sql.raw(REVENUE_EARNING_EVENTS.map((s) => `'${s}'`).join(", "));
    const res = await db.execute(sql`
      WITH cur AS (
        SELECT page, SUM(clicks)::int AS clicks, SUM(impressions)::int AS impressions,
               CASE WHEN SUM(impressions) > 0 THEN SUM("position" * impressions) / SUM(impressions) END AS avg_pos
        FROM gsc_page_daily
        WHERE "date" > ${endDate}::date - ${W} AND "date" <= ${endDate}::date
        GROUP BY page
      ),
      prev AS (
        SELECT page, SUM(clicks)::int AS clicks, SUM(impressions)::int AS impressions
        FROM gsc_page_daily
        WHERE "date" > ${endDate}::date - ${W2} AND "date" <= ${endDate}::date - ${W}
        GROUP BY page
      ),
      gsc AS (
        SELECT COALESCE(c.page, p.page) AS page,
               COALESCE(c.clicks, 0) AS clicks,
               COALESCE(c.impressions, 0) AS impressions,
               c.avg_pos,
               COALESCE(p.clicks, 0) AS prev_clicks,
               COALESCE(p.impressions, 0) AS prev_impressions
        FROM cur c FULL OUTER JOIN prev p ON c.page = p.page
        ORDER BY COALESCE(c.impressions, 0) DESC
        LIMIT 200
      ),
      gsc_norm AS (
        SELECT g.*,
               CASE WHEN rtrim(regexp_replace(g.page, '^https?://[^/]+', ''), '/') = ''
                    THEN '/'
                    ELSE rtrim(regexp_replace(g.page, '^https?://[^/]+', ''), '/')
               END AS path
        FROM gsc g
      ),
      org AS (
        SELECT DISTINCT
               CASE WHEN rtrim(landing_path, '/') = '' THEN '/' ELSE rtrim(landing_path, '/') END AS path,
               session_id
        FROM search_intelligence_events
        WHERE event_name = 'search_landing'
          AND traffic_source IN (${organicSrc})
          AND landing_path IS NOT NULL
          AND session_id IS NOT NULL AND session_id NOT IN ('anon', '')
          AND created_at >= CURRENT_DATE - ${W2}
      ),
      org_counts AS (
        SELECT path, COUNT(*)::int AS organic_sessions FROM org GROUP BY path
      ),
      fun AS (
        SELECT o.path,
               COUNT(DISTINCT f.session_id)::int AS funnel_sessions,
               COUNT(DISTINCT f.session_id) FILTER (WHERE f.event_name IN ('checkout_completed', 'booking_completed'))::int AS bookings
        FROM org o JOIN strategy_funnel_events f ON f.session_id = o.session_id
        GROUP BY o.path
      ),
      rev AS (
        SELECT o.path,
               COALESCE(SUM(r.amount_cents) FILTER (WHERE r.event_type IN (${earning})), 0)::bigint AS revenue_cents,
               COUNT(DISTINCT r.session_id) FILTER (WHERE r.ai_assisted = true AND r.event_type IN (${earning}))::int AS ai_conversions
        FROM org o JOIN revenue_intelligence_events r ON r.session_id = o.session_id
        GROUP BY o.path
      )
      SELECT g.path, g.clicks, g.impressions, g.avg_pos, g.prev_clicks, g.prev_impressions,
             COALESCE(oc.organic_sessions, 0) AS organic_sessions,
             COALESCE(f.funnel_sessions, 0) AS funnel_sessions,
             COALESCE(f.bookings, 0) AS bookings,
             COALESCE(rv.revenue_cents, 0) AS revenue_cents,
             COALESCE(rv.ai_conversions, 0) AS ai_conversions
      FROM gsc_norm g
      LEFT JOIN org_counts oc ON oc.path = g.path
      LEFT JOIN fun f ON f.path = g.path
      LEFT JOIN rev rv ON rv.path = g.path
      ORDER BY g.impressions DESC, g.clicks DESC
    `);
    const rows = res.rows as Array<{
      path: string; clicks: number; impressions: number; avg_pos: number | null;
      prev_clicks: number; prev_impressions: number; organic_sessions: number;
      funnel_sessions: number; bookings: number; revenue_cents: string | number; ai_conversions: number;
    }>;
    if (rows.length === 0) return null;
    const items: LandingPageIntelItem[] = rows.map((r) => {
      const clicks = Number(r.clicks);
      const impressions = Number(r.impressions);
      return {
        path: r.path,
        clicks,
        impressions,
        ctrPct: impressions > 0 ? Math.round((clicks / impressions) * 10000) / 100 : null,
        avgPosition: r.avg_pos == null ? null : Math.round(Number(r.avg_pos) * 10) / 10,
        deltaClicks: clicks - Number(r.prev_clicks),
        deltaImpressions: impressions - Number(r.prev_impressions),
        organicVisitors: Number(r.organic_sessions),
        organicFunnelSessions: Number(r.funnel_sessions),
        organicBookings: Number(r.bookings),
        organicRevenueCents: Number(r.revenue_cents),
        aiAssistedConversions: Number(r.ai_conversions),
      };
    });
    return {
      windowDays: win,
      items,
      attributionNote:
        "Clicks/impressions/position come from Google Search Console (page-level; Google privacy-filters some queries). " +
        "Visitors, funnel sessions, bookings and revenue are first-party session joins from organic search landings on the same path. " +
        "Query→revenue linkage is inferred through the landing page — search engines do not expose per-query conversion identity.",
    };
  }

  // ── Phase 72.4R — SEO audit storage ───────────────────────────────────────

  async createSeoAuditRun(): Promise<number> {
    const [row] = await db.insert(seoAuditRuns).values({ status: "running" }).returning({ id: seoAuditRuns.id });
    return row.id;
  }

  async finishSeoAuditRun(id: number, patch: SeoAuditRunPatch): Promise<void> {
    await db.update(seoAuditRuns).set({
      status: patch.status,
      finishedAt: new Date(),
      pagesAudited: patch.pagesAudited ?? 0,
      issuesFound: patch.issuesFound ?? 0,
      errorText: patch.errorText ?? null,
      detail: patch.detail ?? null,
    }).where(eq(seoAuditRuns.id, id));
  }

  async insertSeoPageAudits(runId: number, rows: SeoPageAuditInsertRow[]): Promise<void> {
    for (const batch of chunkRows(rows, 200)) {
      await db.insert(seoPageAudits).values(batch.map((r) => ({ ...r, runId })));
    }
  }

  async insertSeoSchemaAudits(runId: number, rows: SeoSchemaAuditInsertRow[]): Promise<void> {
    for (const batch of chunkRows(rows, 200)) {
      await db.insert(seoSchemaAudits).values(batch.map((r) => ({ ...r, runId })));
    }
  }

  async insertSeoIndexabilityAudits(runId: number, rows: SeoIndexabilityInsertRow[]): Promise<void> {
    for (const batch of chunkRows(rows, 200)) {
      await db.insert(seoIndexabilityAudits).values(batch.map((r) => ({ ...r, runId })));
    }
  }

  private toAuditRunInfo(r: typeof seoAuditRuns.$inferSelect): AuditRunInfo {
    return {
      id: r.id,
      status: r.status,
      startedAt: r.startedAt.toISOString(),
      finishedAt: r.finishedAt ? r.finishedAt.toISOString() : null,
      pagesAudited: r.pagesAudited,
      issuesFound: r.issuesFound,
      errorText: r.errorText,
    };
  }

  async getRecentAuditRuns(limit = 10): Promise<AuditRunInfo[]> {
    const rows = await db.select().from(seoAuditRuns).orderBy(desc(seoAuditRuns.startedAt)).limit(Math.min(limit, 25));
    return rows.map((r) => this.toAuditRunInfo(r));
  }

  private async latestFinishedAuditRun(): Promise<typeof seoAuditRuns.$inferSelect | null> {
    const rows = await db.select().from(seoAuditRuns)
      .where(sql`${seoAuditRuns.status} IN ('success', 'partial')`)
      .orderBy(desc(seoAuditRuns.startedAt)).limit(1);
    return rows[0] ?? null;
  }

  async getStructuredDataSummary(): Promise<StructuredDataSummary | null> {
    const run = await this.latestFinishedAuditRun();
    if (!run) return null;
    const covRes = await db.execute(sql`
      SELECT schema_type,
             COUNT(*) FILTER (WHERE expected)::int AS expected_pages,
             COUNT(*) FILTER (WHERE expected AND present)::int AS present_on_expected,
             COUNT(*) FILTER (WHERE present)::int AS present_anywhere,
             COUNT(*) FILTER (WHERE valid = false)::int AS invalid_count
      FROM seo_schema_audits
      WHERE run_id = ${run.id}
      GROUP BY schema_type
      ORDER BY schema_type
    `);
    const itemsRes = await db.execute(sql`
      SELECT path, schema_type, expected, present, valid, issues
      FROM seo_schema_audits
      WHERE run_id = ${run.id}
      ORDER BY expected DESC, present ASC, path ASC
      LIMIT 400
    `);
    const coverage: SchemaCoverageItem[] = (covRes.rows as Array<{ schema_type: string; expected_pages: number; present_on_expected: number; present_anywhere: number; invalid_count: number }>).map((r) => ({
      schemaType: r.schema_type,
      expectedPages: Number(r.expected_pages),
      presentOnExpected: Number(r.present_on_expected),
      presentAnywhere: Number(r.present_anywhere),
      invalidCount: Number(r.invalid_count),
    }));
    const items: SchemaAuditPageItem[] = (itemsRes.rows as Array<{ path: string; schema_type: string; expected: boolean; present: boolean; valid: boolean | null; issues: string[] }>).map((r) => ({
      path: r.path,
      schemaType: r.schema_type,
      expected: r.expected,
      present: r.present,
      valid: r.valid,
      issues: Array.isArray(r.issues) ? r.issues : [],
    }));
    return {
      runId: run.id,
      auditedAt: (run.finishedAt ?? run.startedAt).toISOString(),
      pagesAudited: run.pagesAudited,
      coverage,
      items,
      note:
        "Structured data audited from server-delivered HTML (what non-JS crawlers receive). Expected types are enforced " +
        "only where they apply — Organization/WebSite/Person on the homepage, Article on blog posts. LocalBusiness is " +
        "deliberately never required for this digital-first brand; other types are validated when found.",
    };
  }

  async getMetadataAuditSummary(): Promise<MetadataAuditSummary | null> {
    const run = await this.latestFinishedAuditRun();
    if (!run) return null;
    const pagesRes = await db.execute(sql`
      SELECT path, http_status, title, title_length, meta_description, description_length,
             canonical, canonical_ok, robots_meta, noindex,
             og_title, og_description, og_image, twitter_title, twitter_description, twitter_image, issues
      FROM seo_page_audits
      WHERE run_id = ${run.id}
      ORDER BY jsonb_array_length(issues) DESC, path ASC
      LIMIT 200
    `);
    const statsRes = await db.execute(sql`
      SELECT COUNT(*)::int AS total,
             COUNT(*) FILTER (WHERE jsonb_array_length(issues) > 0)::int AS with_issues
      FROM seo_page_audits WHERE run_id = ${run.id}
    `);
    const dupTitlesRes = await db.execute(sql`
      SELECT title AS value, COUNT(*)::int AS count, array_agg(path ORDER BY path) AS paths
      FROM seo_page_audits
      WHERE run_id = ${run.id} AND http_status = 200 AND title IS NOT NULL
      GROUP BY title HAVING COUNT(*) > 1
      ORDER BY COUNT(*) DESC LIMIT 20
    `);
    const dupDescRes = await db.execute(sql`
      SELECT meta_description AS value, COUNT(*)::int AS count, array_agg(path ORDER BY path) AS paths
      FROM seo_page_audits
      WHERE run_id = ${run.id} AND http_status = 200 AND meta_description IS NOT NULL
      GROUP BY meta_description HAVING COUNT(*) > 1
      ORDER BY COUNT(*) DESC LIMIT 20
    `);
    const toDup = (rows: unknown[]): DuplicateMetaItem[] =>
      (rows as Array<{ value: string; count: number; paths: string[] }>).map((r) => ({
        value: r.value.slice(0, 200),
        count: Number(r.count),
        paths: (Array.isArray(r.paths) ? r.paths : []).slice(0, 12),
      }));
    const pages: MetadataPageItem[] = (pagesRes.rows as Array<Record<string, unknown>>).map((r) => ({
      path: String(r.path),
      httpStatus: Number(r.http_status),
      title: (r.title as string | null),
      titleLength: Number(r.title_length),
      metaDescription: (r.meta_description as string | null),
      descriptionLength: Number(r.description_length),
      canonical: (r.canonical as string | null),
      canonicalOk: (r.canonical_ok as boolean | null),
      robotsMeta: (r.robots_meta as string | null),
      noindex: Boolean(r.noindex),
      ogTitle: r.og_title != null,
      ogDescription: r.og_description != null,
      ogImage: r.og_image != null,
      twitterTitle: r.twitter_title != null,
      twitterDescription: r.twitter_description != null,
      twitterImage: r.twitter_image != null,
      issues: Array.isArray(r.issues) ? (r.issues as string[]) : [],
    }));
    const stats = (statsRes.rows[0] ?? {}) as { total?: number; with_issues?: number };
    return {
      runId: run.id,
      auditedAt: (run.finishedAt ?? run.startedAt).toISOString(),
      pagesAudited: Number(stats.total ?? run.pagesAudited),
      pagesWithIssues: Number(stats.with_issues ?? 0),
      duplicateTitles: toDup(dupTitlesRes.rows),
      duplicateDescriptions: toDup(dupDescRes.rows),
      pages,
      note:
        "Audited from server-delivered HTML — exactly what social scrapers and non-JS crawlers receive. " +
        "Client-side Helmet rewrites these tags after hydration for JS-rendering crawlers like Googlebot; " +
        "gaps flagged here are real for non-rendering bots.",
    };
  }

  async getIndexabilitySummary(): Promise<IndexabilitySummary | null> {
    const run = await this.latestFinishedAuditRun();
    if (!run) return null;
    const rowsRes = await db.execute(sql`
      SELECT kind, url, ok, http_status, detail
      FROM seo_indexability_audits
      WHERE run_id = ${run.id}
      ORDER BY ok ASC, kind ASC, url ASC
      LIMIT 500
    `);
    const all = (rowsRes.rows as Array<{ kind: string; url: string; ok: boolean; http_status: number | null; detail: string | null }>).map((r): IndexabilityCheckItem => ({
      kind: r.kind,
      url: r.url,
      ok: r.ok,
      httpStatus: r.http_status == null ? null : Number(r.http_status),
      detail: r.detail,
    }));
    const byKind = (kind: string) => all.filter((r) => r.kind === kind);
    const detail = (run.detail ?? {}) as Record<string, unknown>;
    const robotsRow = byKind("robots_txt")[0];
    const sitemapRow = byKind("sitemap")[0];
    return {
      runId: run.id,
      auditedAt: (run.finishedAt ?? run.startedAt).toISOString(),
      robotsTxtOk: robotsRow ? robotsRow.ok : Boolean(detail.robotsTxtOk),
      sitemapOk: sitemapRow ? sitemapRow.ok : Boolean(detail.sitemapOk),
      sitemapUrlCount: Number(detail.sitemapUrlCount ?? 0),
      sitemapUrlsChecked: Number(detail.sitemapUrlsChecked ?? 0),
      sitemapUrlFailures: byKind("sitemap_url").filter((r) => !r.ok).slice(0, 50),
      canonicalIssues: byKind("canonical").filter((r) => !r.ok).slice(0, 50),
      noindexPages: byKind("noindex").filter((r) => !r.ok).slice(0, 50),
      redirectChains: byKind("redirect").slice(0, 50),
      brokenInternalLinks: byKind("internal_link").filter((r) => !r.ok).slice(0, 50),
      internalLinksChecked: Number(detail.internalLinksChecked ?? 0),
      note:
        "Checks run against this server's own routes (path-level). robots.txt and sitemap.xml are the live served files; " +
        "production CDN/redirect behavior may differ slightly.",
    };
  }

  // ── Phase 72.4R — Core Web Vitals + organic revenue ───────────────────────

  async recordWebVitals(input: WebVitalsRequest): Promise<void> {
    // Empty-string identity contamination guard: ''/anon → NULL at ingestion.
    const norm = (v?: string | null): string | null => {
      const t = v?.trim();
      if (!t || t === "anon") return null;
      return t;
    };
    await db.insert(webVitalsEvents).values({
      metric: input.metric,
      value: input.value,
      page: norm(input.page)?.slice(0, 600) ?? null,
      device: norm(input.device)?.toLowerCase().slice(0, 40) ?? null,
      source: "rum_field", // stamped server-side — clients can never label data
      sessionId: norm(input.sessionId),
    });
  }

  async getWebVitalsSummary(windowDays: number): Promise<WebVitalsSummary> {
    const win = clampWindowDays(windowDays);
    const res = await db.execute(sql`
      SELECT metric,
             COALESCE(NULLIF(device, ''), 'unknown') AS device_class,
             source,
             percentile_cont(0.75) WITHIN GROUP (ORDER BY "value") AS p75,
             COUNT(*)::int AS samples
      FROM web_vitals_events
      WHERE created_at >= NOW() - INTERVAL '${sql.raw(String(win))} days'
      GROUP BY metric, COALESCE(NULLIF(device, ''), 'unknown'), source
      ORDER BY metric ASC, device_class ASC
    `);
    const rows = res.rows as Array<{ metric: string; device_class: string; source: string; p75: number | null; samples: number }>;
    const rate = (metric: string, p75: number | null): WebVitalsMetricSummary["rating"] => {
      if (p75 === null) return null;
      const thresholds = WEB_VITALS_THRESHOLDS[metric as WebVitalsMetric];
      if (!thresholds) return null;
      if (p75 <= thresholds[0]) return "pass";
      if (p75 <= thresholds[1]) return "needs_improvement";
      return "fail";
    };
    const metrics: WebVitalsMetricSummary[] = rows.map((r) => {
      const raw = r.p75 == null ? null : Number(r.p75);
      const p75 = raw == null ? null : (r.metric === "cls" ? Math.round(raw * 1000) / 1000 : Math.round(raw));
      return {
        metric: r.metric,
        deviceClass: r.device_class,
        p75,
        rating: rate(r.metric, p75),
        samples: Number(r.samples),
        source: r.source,
      };
    });
    return {
      windowDays: win,
      fieldDataAvailable: metrics.some((m) => (m.source === "rum_field" || m.source === "crux_field") && m.samples > 0),
      syntheticDataAvailable: metrics.some((m) => m.source === "lighthouse_lab" && m.samples > 0),
      metrics,
      thresholds: "p75 targets — LCP ≤2500ms good / >4000ms poor; INP ≤200ms / >500ms; CLS ≤0.10 / >0.25",
      note:
        "Real-user field data (rum_field) collected from actual visitors via the web-vitals library. " +
        "Synthetic/lab measurements, if ever imported, are labeled lighthouse_lab and are never presented as field data.",
    };
  }

  async getOrganicRevenueSummary(): Promise<OrganicRevenueSummary> {
    const organicSrc = sql.raw(ORGANIC_SEARCH_SOURCES.map((s) => `'${s}'`).join(", "));
    const earning = sql.raw(REVENUE_EARNING_EVENTS.map((s) => `'${s}'`).join(", "));
    const totalsRes = await db.execute(sql`
      WITH org AS (
        SELECT DISTINCT
               CASE WHEN rtrim(landing_path, '/') = '' THEN '/' ELSE rtrim(landing_path, '/') END AS path,
               session_id
        FROM search_intelligence_events
        WHERE event_name = 'search_landing'
          AND traffic_source IN (${organicSrc})
          AND landing_path IS NOT NULL
          AND session_id IS NOT NULL AND session_id NOT IN ('anon', '')
          AND created_at >= NOW() - INTERVAL '90 days'
      ),
      org_sessions AS (SELECT DISTINCT session_id FROM org),
      fun AS (
        SELECT COUNT(DISTINCT f.session_id)::int AS funnel_sessions,
               COUNT(DISTINCT f.session_id) FILTER (WHERE f.event_name IN ('checkout_completed', 'booking_completed'))::int AS bookings
        FROM org_sessions o JOIN strategy_funnel_events f ON f.session_id = o.session_id
      ),
      rev AS (
        SELECT COALESCE(SUM(r.amount_cents) FILTER (WHERE r.event_type IN (${earning})), 0)::bigint AS revenue_cents,
               COUNT(DISTINCT r.session_id) FILTER (WHERE r.ai_assisted = true AND r.event_type IN (${earning}))::int AS ai_conversions,
               COALESCE(SUM(r.amount_cents) FILTER (WHERE r.ai_assisted = true AND r.event_type IN (${earning})), 0)::bigint AS ai_revenue_cents
        FROM org_sessions o JOIN revenue_intelligence_events r ON r.session_id = o.session_id
      )
      SELECT (SELECT COUNT(*)::int FROM org_sessions) AS organic_sessions,
             fun.funnel_sessions, fun.bookings, rev.revenue_cents, rev.ai_conversions, rev.ai_revenue_cents
      FROM fun, rev
    `);
    const byPageRes = await db.execute(sql`
      WITH org AS (
        SELECT DISTINCT
               CASE WHEN rtrim(landing_path, '/') = '' THEN '/' ELSE rtrim(landing_path, '/') END AS path,
               session_id
        FROM search_intelligence_events
        WHERE event_name = 'search_landing'
          AND traffic_source IN (${organicSrc})
          AND landing_path IS NOT NULL
          AND session_id IS NOT NULL AND session_id NOT IN ('anon', '')
          AND created_at >= NOW() - INTERVAL '90 days'
      ),
      fun AS (
        SELECT o.path,
               COUNT(DISTINCT f.session_id)::int AS funnel_sessions,
               COUNT(DISTINCT f.session_id) FILTER (WHERE f.event_name IN ('checkout_completed', 'booking_completed'))::int AS bookings
        FROM org o JOIN strategy_funnel_events f ON f.session_id = o.session_id
        GROUP BY o.path
      ),
      rev AS (
        SELECT o.path,
               COALESCE(SUM(r.amount_cents) FILTER (WHERE r.event_type IN (${earning})), 0)::bigint AS revenue_cents,
               COUNT(DISTINCT r.session_id) FILTER (WHERE r.ai_assisted = true AND r.event_type IN (${earning}))::int AS ai_conversions
        FROM org o JOIN revenue_intelligence_events r ON r.session_id = o.session_id
        GROUP BY o.path
      ),
      base AS (
        SELECT path, COUNT(*)::int AS organic_sessions FROM org GROUP BY path
      )
      SELECT b.path, b.organic_sessions,
             COALESCE(f.funnel_sessions, 0) AS funnel_sessions,
             COALESCE(f.bookings, 0) AS bookings,
             COALESCE(rv.revenue_cents, 0) AS revenue_cents,
             COALESCE(rv.ai_conversions, 0) AS ai_conversions
      FROM base b
      LEFT JOIN fun f ON f.path = b.path
      LEFT JOIN rev rv ON rv.path = b.path
      ORDER BY COALESCE(rv.revenue_cents, 0) DESC, b.organic_sessions DESC
      LIMIT 10
    `);
    const t = (totalsRes.rows[0] ?? {}) as Record<string, unknown>;
    const byLandingPage: OrganicPageOutcome[] = (byPageRes.rows as Array<Record<string, unknown>>).map((r) => ({
      path: String(r.path),
      organicSessions: Number(r.organic_sessions ?? 0),
      funnelSessions: Number(r.funnel_sessions ?? 0),
      bookings: Number(r.bookings ?? 0),
      revenueCents: Number(r.revenue_cents ?? 0),
      aiAssistedConversions: Number(r.ai_conversions ?? 0),
    }));
    return {
      organicSessions: Number(t.organic_sessions ?? 0),
      organicFunnelSessions: Number(t.funnel_sessions ?? 0),
      organicBookings: Number(t.bookings ?? 0),
      organicRevenueCents: Number(t.revenue_cents ?? 0),
      aiAssistedConversions: Number(t.ai_conversions ?? 0),
      aiAssistedRevenueCents: Number(t.ai_revenue_cents ?? 0),
      byLandingPage,
      attributionNote:
        "Inferred attribution: revenue is joined to organic search landings from the last 90 days by shared " +
        "first-party session id. This is session-level attribution, not Google-verified keyword attribution — " +
        "treat keyword-to-revenue reads as directional.",
    };
  }

  async getTestimonials(all = false): Promise<Testimonial[]> {
    if (all) {
      return db.select().from(testimonials).orderBy(testimonials.createdAt);
    }
    return db.select().from(testimonials)
      .where(eq(testimonials.approved, true))
      .orderBy(testimonials.createdAt);
  }

  // Sprint 70.2 — bounded newest-first read for the public homepage feed.
  async getLatestApprovedTestimonials(limit = 3): Promise<Testimonial[]> {
    const capped = Math.max(1, Math.min(limit, 12));
    return db.select().from(testimonials)
      .where(eq(testimonials.approved, true))
      .orderBy(desc(testimonials.createdAt))
      .limit(capped);
  }

  async createTestimonial(t: InsertTestimonial): Promise<Testimonial> {
    const [row] = await db.insert(testimonials).values(t).returning();
    return row;
  }

  async deleteTestimonial(id: number): Promise<void> {
    await db.delete(testimonials).where(eq(testimonials.id, id));
  }

  async toggleTestimonialApproval(id: number): Promise<Testimonial | undefined> {
    const [existing] = await db.select().from(testimonials).where(eq(testimonials.id, id));
    if (!existing) return undefined;
    const [updated] = await db.update(testimonials)
      .set({ approved: !existing.approved })
      .where(eq(testimonials.id, id))
      .returning();
    return updated;
  }

  async getContentDrafts(status?: string): Promise<ContentDraft[]> {
    if (status) {
      return db.select().from(contentDrafts).where(eq(contentDrafts.status, status)).orderBy(desc(contentDrafts.createdAt));
    }
    return db.select().from(contentDrafts).orderBy(desc(contentDrafts.createdAt));
  }

  async getContentDraft(id: number): Promise<ContentDraft | undefined> {
    const [row] = await db.select().from(contentDrafts).where(eq(contentDrafts.id, id));
    return row;
  }

  async createContentDraft(draft: InsertContentDraft): Promise<ContentDraft> {
    const [row] = await db.insert(contentDrafts).values(draft).returning();
    return row;
  }

  async updateContentDraft(id: number, updates: UpdateContentDraft): Promise<ContentDraft | undefined> {
    const [row] = await db.update(contentDrafts)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(contentDrafts.id, id))
      .returning();
    return row;
  }

  async setContentDraftStatus(id: number, status: string, publishedPostId?: number): Promise<ContentDraft | undefined> {
    const set: Record<string, unknown> = { status, updatedAt: new Date() };
    if (publishedPostId !== undefined) set.publishedPostId = publishedPostId;
    const [row] = await db.update(contentDrafts)
      .set(set)
      .where(eq(contentDrafts.id, id))
      .returning();
    return row;
  }

  async transitionContentDraftStatus(id: number, from: string[], to: string): Promise<ContentDraft | undefined> {
    const [row] = await db.update(contentDrafts)
      .set({ status: to, updatedAt: new Date() })
      .where(and(eq(contentDrafts.id, id), inArray(contentDrafts.status, from)))
      .returning();
    return row;
  }

  async deleteContentDraft(id: number): Promise<void> {
    await db.delete(contentDrafts).where(eq(contentDrafts.id, id));
  }

  async getAuthorityItems(publishedOnly = true): Promise<AuthorityItem[]> {
    const order = [asc(authorityItems.sortOrder), desc(authorityItems.createdAt)];
    if (publishedOnly) {
      return db.select().from(authorityItems).where(eq(authorityItems.published, true)).orderBy(...order);
    }
    return db.select().from(authorityItems).orderBy(...order);
  }

  async getAuthorityItem(id: number): Promise<AuthorityItem | undefined> {
    const [row] = await db.select().from(authorityItems).where(eq(authorityItems.id, id));
    return row;
  }

  async createAuthorityItem(item: InsertAuthorityItem): Promise<AuthorityItem> {
    const [row] = await db.insert(authorityItems).values(item).returning();
    return row;
  }

  async updateAuthorityItem(id: number, updates: UpdateAuthorityItem): Promise<AuthorityItem | undefined> {
    const [row] = await db.update(authorityItems)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(authorityItems.id, id))
      .returning();
    return row;
  }

  async deleteAuthorityItem(id: number): Promise<void> {
    await db.delete(authorityItems).where(eq(authorityItems.id, id));
  }

  async getMarketplaceProducts(publishedOnly = true): Promise<MarketplaceProduct[]> {
    const order = [asc(marketplaceProducts.sortOrder), desc(marketplaceProducts.createdAt)];
    if (publishedOnly) {
      return db.select().from(marketplaceProducts).where(eq(marketplaceProducts.published, true)).orderBy(...order);
    }
    return db.select().from(marketplaceProducts).orderBy(...order);
  }

  async getMarketplaceProduct(id: number): Promise<MarketplaceProduct | undefined> {
    const [row] = await db.select().from(marketplaceProducts).where(eq(marketplaceProducts.id, id));
    return row;
  }

  async getMarketplaceProductBySlug(slug: string): Promise<MarketplaceProduct | undefined> {
    const [row] = await db.select().from(marketplaceProducts).where(eq(marketplaceProducts.slug, slug));
    return row;
  }

  async createMarketplaceProduct(product: InsertMarketplaceProduct): Promise<MarketplaceProduct> {
    const [row] = await db.insert(marketplaceProducts).values(product).returning();
    return row;
  }

  async updateMarketplaceProduct(id: number, updates: UpdateMarketplaceProduct): Promise<MarketplaceProduct | undefined> {
    const [row] = await db.update(marketplaceProducts)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(marketplaceProducts.id, id))
      .returning();
    return row;
  }

  async deleteMarketplaceProduct(id: number): Promise<void> {
    await db.delete(marketplaceProducts).where(eq(marketplaceProducts.id, id));
  }

  async setOrderFulfillment(stripeSessionId: string, fulfillmentStatus: string): Promise<Order | undefined> {
    const [row] = await db.update(orders)
      .set({ fulfillmentStatus, updatedAt: new Date() })
      .where(eq(orders.stripeSessionId, stripeSessionId))
      .returning();
    return row;
  }

  async getBlogPosts(publishedOnly = true): Promise<BlogPost[]> {
    if (publishedOnly) {
      return db.select().from(blogPosts).where(eq(blogPosts.published, true)).orderBy(blogPosts.createdAt);
    }
    return db.select().from(blogPosts).orderBy(blogPosts.createdAt);
  }

  // Sprint 70.2 — bounded, body-free projection for the public homepage feed
  // (blog bodies are the only large column; the feed never loads them).
  async getLatestPublishedBlogPosts(limit = 3) {
    const capped = Math.max(1, Math.min(limit, 12));
    return db
      .select({
        id: blogPosts.id,
        title: blogPosts.title,
        slug: blogPosts.slug,
        excerpt: blogPosts.excerpt,
        category: blogPosts.category,
        createdAt: blogPosts.createdAt,
      })
      .from(blogPosts)
      .where(eq(blogPosts.published, true))
      .orderBy(desc(blogPosts.createdAt))
      .limit(capped);
  }

  async getBlogPost(id: number): Promise<BlogPost | undefined> {
    const [post] = await db.select().from(blogPosts).where(eq(blogPosts.id, id));
    return post;
  }

  async getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
    const [post] = await db.select().from(blogPosts).where(eq(blogPosts.slug, slug));
    return post;
  }

  async createBlogPost(post: InsertBlogPost): Promise<BlogPost> {
    const [row] = await db.insert(blogPosts).values(post).returning();
    return row;
  }

  async updateBlogPost(id: number, updates: UpdateBlogPost): Promise<BlogPost | undefined> {
    const [row] = await db.update(blogPosts)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(blogPosts.id, id))
      .returning();
    return row;
  }

  async deleteBlogPost(id: number): Promise<void> {
    await db.delete(blogPosts).where(eq(blogPosts.id, id));
  }

  async toggleBlogPostPublished(id: number): Promise<BlogPost | undefined> {
    const [existing] = await db.select().from(blogPosts).where(eq(blogPosts.id, id));
    if (!existing) return undefined;
    const [updated] = await db.update(blogPosts)
      .set({ published: !existing.published, updatedAt: new Date() })
      .where(eq(blogPosts.id, id))
      .returning();
    return updated;
  }

  // Phase 72 — Content Distribution Engine (Campaigns)
  async createCampaignFromBlog(input: CreateCampaignInput): Promise<CampaignWithAssets> {
    return db.transaction(async (tx) => {
      const [campaign] = await tx.insert(campaigns).values({
        title: input.title,
        source: "blog",
        blogPostId: input.blogPostId,
        blogSlug: input.blogSlug,
        topic: input.topic ?? "",
      }).returning();
      const blogContent = input.blogContent ?? "";
      const rows = CAMPAIGN_ASSET_KEYS.map((assetKey) => ({
        campaignId: campaign.id,
        assetKey,
        content: assetKey === "blog" ? blogContent : "",
        status: (assetKey === "blog" && blogContent ? "generated" : "empty") as string,
      }));
      const assets = await tx.insert(campaignAssets).values(rows).returning();
      return { ...campaign, assets };
    });
  }

  async listCampaigns(): Promise<CampaignWithAssets[]> {
    const list = await db.select().from(campaigns).orderBy(desc(campaigns.createdAt));
    if (list.length === 0) return [];
    const ids = list.map((c) => c.id);
    const allAssets = await db.select().from(campaignAssets)
      .where(inArray(campaignAssets.campaignId, ids))
      .orderBy(asc(campaignAssets.id));
    const byCampaign = new Map<number, CampaignAsset[]>();
    for (const a of allAssets) {
      const arr = byCampaign.get(a.campaignId);
      if (arr) arr.push(a);
      else byCampaign.set(a.campaignId, [a]);
    }
    return list.map((c) => ({ ...c, assets: byCampaign.get(c.id) ?? [] }));
  }

  async updateCampaign(id: number, updates: UpdateCampaignInput): Promise<Campaign | undefined> {
    const set: Partial<typeof campaigns.$inferInsert> = { updatedAt: new Date() };
    if (updates.status !== undefined) set.status = updates.status;
    if (updates.title !== undefined) set.title = updates.title;
    const [row] = await db.update(campaigns).set(set).where(eq(campaigns.id, id)).returning();
    return row;
  }

  async duplicateCampaign(id: number): Promise<CampaignWithAssets | undefined> {
    return db.transaction(async (tx) => {
      const [source] = await tx.select().from(campaigns).where(eq(campaigns.id, id));
      if (!source) return undefined;
      const srcAssets = await tx.select().from(campaignAssets)
        .where(eq(campaignAssets.campaignId, id))
        .orderBy(asc(campaignAssets.id));
      const [copy] = await tx.insert(campaigns).values({
        title: `Copy of ${source.title}`.slice(0, 300),
        source: source.source,
        blogPostId: source.blogPostId,
        blogSlug: source.blogSlug,
        topic: source.topic,
        status: "draft",
      }).returning();
      const rows = srcAssets.length > 0
        ? srcAssets.map((a) => ({ campaignId: copy.id, assetKey: a.assetKey, content: a.content, status: a.status }))
        : CAMPAIGN_ASSET_KEYS.map((assetKey) => ({ campaignId: copy.id, assetKey, content: "", status: "empty" as string }));
      const assets = await tx.insert(campaignAssets).values(rows).returning();
      return { ...copy, assets };
    });
  }

  async getCampaign(id: number): Promise<CampaignWithAssets | undefined> {
    const [campaign] = await db.select().from(campaigns).where(eq(campaigns.id, id));
    if (!campaign) return undefined;
    const assets = await db.select().from(campaignAssets)
      .where(eq(campaignAssets.campaignId, id))
      .orderBy(asc(campaignAssets.id));
    return { ...campaign, assets };
  }

  async updateCampaignAsset(
    campaignId: number,
    assetKey: CampaignAssetKey,
    updates: UpdateCampaignAssetInput,
  ): Promise<CampaignAsset | undefined> {
    return db.transaction(async (tx) => {
      const [campaign] = await tx.select({ id: campaigns.id }).from(campaigns).where(eq(campaigns.id, campaignId));
      if (!campaign) return undefined;
      const now = new Date();
      const [row] = await tx.insert(campaignAssets)
        .values({
          campaignId,
          assetKey,
          content: updates.content,
          status: updates.status ?? "edited",
          updatedAt: now,
        })
        .onConflictDoUpdate({
          target: [campaignAssets.campaignId, campaignAssets.assetKey],
          set: {
            content: updates.content,
            status: updates.status ?? "edited",
            updatedAt: now,
          },
        })
        .returning();
      await tx.update(campaigns).set({ updatedAt: now }).where(eq(campaigns.id, campaignId));
      return row;
    });
  }

  async deleteCampaign(id: number): Promise<void> {
    await db.transaction(async (tx) => {
      await tx.delete(campaignAssets).where(eq(campaignAssets.campaignId, id));
      await tx.delete(campaigns).where(eq(campaigns.id, id));
    });
  }

  // Phase 35 — Knowledge Base
  async getKnowledgeDocs(publishedOnly?: boolean): Promise<KnowledgeDocument[]> {
    const query = db.select().from(knowledgeDocuments);
    if (publishedOnly) {
      return query.where(eq(knowledgeDocuments.isPublished, true)).orderBy(desc(knowledgeDocuments.priority), asc(knowledgeDocuments.createdAt));
    }
    return query.orderBy(desc(knowledgeDocuments.priority), asc(knowledgeDocuments.createdAt));
  }

  async getPublishedKnowledgeByIntent(intent?: string | null): Promise<KnowledgeDocument[]> {
    const INTENT_CATEGORY_MAP: Record<string, string[]> = {
      app_interest: ["apps", "general"],
      book_interest: ["books", "general"],
      music_interest: ["music", "general"],
      art_commission: ["art_studio", "general"],
      sales_service: ["services", "pricing", "general"],
      sales_consultation: ["services", "pricing", "general"],
      support: ["support", "faq", "general"],
      collaboration: ["collaboration", "general"],
      media_press: ["brand_story", "general"],
      newsletter: ["general"],
      general_brand: ["brand_story", "general"],
    };
    const docs = await db
      .select()
      .from(knowledgeDocuments)
      .where(eq(knowledgeDocuments.isPublished, true))
      .orderBy(desc(knowledgeDocuments.priority), asc(knowledgeDocuments.createdAt));

    if (!intent || !INTENT_CATEGORY_MAP[intent]) return docs.slice(0, 8);

    const preferred = INTENT_CATEGORY_MAP[intent];
    const prioritized = [
      ...docs.filter((d) => preferred.slice(0, -1).includes(d.category)),
      ...docs.filter((d) => d.category === "general"),
      ...docs.filter((d) => !preferred.includes(d.category)),
    ];
    return prioritized.slice(0, 8);
  }

  async createKnowledgeDoc(doc: InsertKnowledgeDoc): Promise<KnowledgeDocument> {
    const [row] = await db.insert(knowledgeDocuments).values(doc).returning();
    return row;
  }

  async updateKnowledgeDoc(id: number, updates: UpdateKnowledgeDoc): Promise<KnowledgeDocument | undefined> {
    const [row] = await db.update(knowledgeDocuments)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(knowledgeDocuments.id, id))
      .returning();
    return row;
  }

  async deleteKnowledgeDoc(id: number): Promise<void> {
    await db.delete(knowledgeDocuments).where(eq(knowledgeDocuments.id, id));
  }

  async toggleKnowledgeDocPublished(id: number): Promise<KnowledgeDocument | undefined> {
    const [existing] = await db.select().from(knowledgeDocuments).where(eq(knowledgeDocuments.id, id));
    if (!existing) return undefined;
    const [updated] = await db.update(knowledgeDocuments)
      .set({ isPublished: !existing.isPublished, updatedAt: new Date() })
      .where(eq(knowledgeDocuments.id, id))
      .returning();
    return updated;
  }

  // Phase 40 — CRM Pipeline
  async updateLeadPipelineStage(
    sessionId: string,
    stage: string,
    note?: string,
    wonValue?: number,
    lostReason?: string,
    followupDueDate?: Date | null
  ): Promise<void> {
    const [existing] = await db
      .select({ stageHistory: chatConversations.stageHistory })
      .from(chatConversations)
      .where(eq(chatConversations.sessionId, sessionId));
    if (!existing) return;

    const history = (existing.stageHistory as { stage: string; at: string; note?: string }[]) ?? [];
    const newEntry = { stage, at: new Date().toISOString(), ...(note ? { note } : {}) };

    const updateData: Partial<ChatConversation> = {
      pipelineStage: stage,
      stageHistory: [...history, newEntry] as any,
      updatedAt: new Date(),
    };
    if (wonValue !== undefined) updateData.wonValue = wonValue;
    if (lostReason !== undefined) updateData.lostReason = lostReason;
    if (followupDueDate !== undefined) updateData.followupDueDate = followupDueDate ?? undefined;

    await db.update(chatConversations).set(updateData).where(eq(chatConversations.sessionId, sessionId));
  }

  async getLeadsByPipelineStage(stage?: string): Promise<ChatConversation[]> {
    if (stage && stage !== "all") {
      return db
        .select()
        .from(chatConversations)
        .where(eq(chatConversations.pipelineStage, stage))
        .orderBy(desc(chatConversations.updatedAt));
    }
    return db.select().from(chatConversations).orderBy(desc(chatConversations.updatedAt));
  }

  // Phase 36 — Consultations
  async getConsultations(activeOnly?: boolean): Promise<Consultation[]> {
    const q = db.select().from(consultations);
    if (activeOnly) {
      const rows = await q.where(eq(consultations.isActive, true)).orderBy(asc(consultations.sortOrder), asc(consultations.createdAt));
      return rows.map(row => row.title === "App / Product Consultation" ? { ...row, description: row.description.replace("Bondedlove, Healthwisesupport, and Video Crafter", "BondedLove and Healthwise Support") } : row);
    }
    return q.orderBy(asc(consultations.sortOrder), asc(consultations.createdAt));
  }

  async getConsultation(id: number): Promise<Consultation | undefined> {
    const [row] = await db.select().from(consultations).where(eq(consultations.id, id));
    return row;
  }

  async createConsultation(data: InsertConsultation): Promise<Consultation> {
    const [row] = await db.insert(consultations).values(data).returning();
    return row;
  }

  async updateConsultation(id: number, data: UpdateConsultation): Promise<Consultation | undefined> {
    const [row] = await db.update(consultations).set(data).where(eq(consultations.id, id)).returning();
    return row;
  }

  async deleteConsultation(id: number): Promise<void> {
    await db.delete(consultations).where(eq(consultations.id, id));
  }

  async toggleConsultationActive(id: number): Promise<Consultation | undefined> {
    const [existing] = await db.select().from(consultations).where(eq(consultations.id, id));
    if (!existing) return undefined;
    const [updated] = await db.update(consultations)
      .set({ isActive: !existing.isActive })
      .where(eq(consultations.id, id))
      .returning();
    return updated;
  }

  async seedDefaultConsultations(): Promise<void> {
    // Idempotent backfill-by-title: guarantees the canonical 7 premium offers exist
    // on both fresh and already-seeded databases without duplicating or overwriting
    // founder-edited rows. Titles must stay in sync with client SESSION_MODE_MAP / SESSION_DETAILS.
    const defaults: InsertConsultation[] = [
      { title: "Brand Strategy Session", description: "Deep-dive into your brand identity, positioning, and growth roadmap. Walk away with a clear action plan to elevate your brand presence across all channels.", duration: 60, price: 9700, currency: "USD", isActive: true, sortOrder: 1 },
      { title: "AI Content Consultation", description: "Learn how to use AI tools to create, schedule, and scale your content strategy. Includes a personalised content calendar template and platform-specific guidance.", duration: 45, price: 7700, currency: "USD", isActive: true, sortOrder: 2 },
      { title: "Creative Direction Call", description: "Get expert creative feedback on your visuals, copywriting, and overall aesthetic. Ideal for product launches, rebrands, or campaigns that need a premium edge.", duration: 60, price: 9700, currency: "USD", isActive: true, sortOrder: 3 },
      { title: "App / Product Consultation", description: "Strategic guidance on your mobile app or digital product — from concept to launch. Covers UX thinking, monetisation, and growth levers based on real-world experience building BondedLove and Healthwise Support.", duration: 90, price: 14700, currency: "USD", isActive: true, sortOrder: 4 },
      { title: "Collaboration Discovery Call", description: "Explore potential partnerships, brand deals, music licensing, or co-creation opportunities with Elevate360Official. A relaxed, high-value call to see if we're a great fit.", duration: 30, price: 0, currency: "USD", isActive: true, sortOrder: 5 },
      { title: "Premium AI Brand Audit", description: "A premium diagnostic across your brand, content, and digital presence. You receive a written report with scores and a prioritized list of the highest-leverage improvements to elevate fast.", duration: 60, price: 19700, currency: "USD", isActive: true, sortOrder: 6 },
      { title: "Founder Growth Strategy Session", description: "A personalized founder growth roadmap built around your strengths — positioning, monetization, and the systems that scale you sustainably without burnout.", duration: 90, price: 24700, currency: "USD", isActive: true, sortOrder: 7 },
    ];
    await db.transaction(async (tx) => {
      // Serialize bootstrap across horizontally scaled instances without
      // requiring a production schema migration.
      await tx.execute(sql`SELECT pg_advisory_xact_lock(hashtext('seed-default-consultations'))`);
      const existing = await tx.select({ title: consultations.title }).from(consultations);
      const existingTitles = new Set(existing.map((c) => c.title));
      const missing = defaults.filter((d) => !existingTitles.has(d.title));
      if (missing.length > 0) await tx.insert(consultations).values(missing);
    });
  }

  // Phase 36 — Bookings
  async createBooking(data: InsertBooking): Promise<Booking> {
    const [row] = await db.insert(bookings).values(data).returning();
    return row;
  }

  async createBookingIdempotent(data: InsertBooking): Promise<{ booking: Booking; existing: boolean }> {
    const identity = [
      data.clientEmail.trim().toLowerCase(),
      data.sessionId ?? "",
      data.consultationId ?? "",
      data.preferredDate?.trim() ?? "",
    ].join("|");
    return db.transaction(async (tx) => {
      await tx.execute(sql`SELECT pg_advisory_xact_lock(hashtext(${identity}))`);
      const conditions = [
        eq(sql`lower(${bookings.clientEmail})`, data.clientEmail.trim().toLowerCase()),
        data.sessionId ? eq(bookings.sessionId, data.sessionId) : isNull(bookings.sessionId),
        data.consultationId ? eq(bookings.consultationId, data.consultationId) : isNull(bookings.consultationId),
        data.preferredDate ? eq(bookings.preferredDate, data.preferredDate) : isNull(bookings.preferredDate),
        gte(bookings.createdAt, new Date(Date.now() - 10 * 60 * 1000)),
      ];
      const [existing] = await tx
        .select()
        .from(bookings)
        .where(and(...conditions))
        .orderBy(desc(bookings.createdAt))
        .limit(1);
      if (existing) return { booking: existing, existing: true };
      const [booking] = await tx.insert(bookings).values(data).returning();
      return { booking, existing: false };
    });
  }

  async getAllBookings(limit = 500): Promise<(Booking & { consultationTitle?: string })[]> {
    const rows = await db.select().from(bookings).orderBy(desc(bookings.createdAt)).limit(limit);
    const allConsultations = await db.select({ id: consultations.id, title: consultations.title }).from(consultations);
    const consultMap = Object.fromEntries(allConsultations.map((c) => [c.id, c.title]));
    return rows.map((b) => ({ ...b, consultationTitle: b.consultationId ? consultMap[b.consultationId] : undefined }));
  }

  async updateBookingStatus(id: number, status: string): Promise<Booking | undefined> {
    const [row] = await db.update(bookings)
      .set({ status, updatedAt: new Date() })
      .where(eq(bookings.id, id))
      .returning();
    return row;
  }

  async deleteBooking(id: number): Promise<void> {
    await db.delete(bookings).where(eq(bookings.id, id));
  }

  // Phase 37 — Orders
  async createOrder(data: {
    stripeSessionId?: string;
    stripePaymentIntentId?: string;
    stripeProductId?: string;
    stripePriceId?: string;
    productName?: string;
    customerEmail: string;
    customerName?: string;
    amountPaid?: number;
    currency?: string;
    status?: string;
    fulfillmentStatus?: string;
    sessionId?: string;
    metadata?: Record<string, any>;
  }): Promise<Order> {
    const [row] = await db.insert(orders).values(data as any).returning();
    return row;
  }

  async getOrderById(id: number): Promise<Order | undefined> {
    const [row] = await db.select().from(orders).where(eq(orders.id, id));
    return row;
  }

  async getOrderByStripeSession(stripeSessionId: string): Promise<Order | undefined> {
    const [row] = await db.select().from(orders).where(eq(orders.stripeSessionId, stripeSessionId));
    return row;
  }

  async getOrderByStripePaymentIntent(stripePaymentIntentId: string): Promise<Order | undefined> {
    const [row] = await db.select().from(orders).where(eq(orders.stripePaymentIntentId, stripePaymentIntentId));
    return row;
  }

  async updateOrderStatus(stripeSessionId: string, status: string, extra?: Partial<{
    stripePaymentIntentId: string;
    amountPaid: number;
    customerName: string;
    customerEmail: string;
  }>): Promise<Order | undefined> {
    const [row] = await db.update(orders)
      .set({ status, updatedAt: new Date(), ...(extra ?? {}) })
      .where(eq(orders.stripeSessionId, stripeSessionId))
      .returning();
    return row;
  }

  async reconcileOneTimeOrderCompletion(
    stripeSessionId: string,
    fullyRefunded: boolean,
    extra: Partial<{
      stripePaymentIntentId: string;
      amountPaid: number;
      customerName: string;
      customerEmail: string;
    }>,
  ): Promise<Order | undefined> {
    return db.transaction(async (tx) => {
      // Serialize completion/refund transitions for this order. The
      // authoritative provider read is passed in so a refund that arrived
      // before the payment-intent link existed still wins.
      await tx.execute(sql`
        SELECT id FROM orders
        WHERE stripe_session_id = ${stripeSessionId}
        FOR UPDATE
      `);
      const [current] = await tx
        .select()
        .from(orders)
        .where(eq(orders.stripeSessionId, stripeSessionId));
      if (!current) return undefined;

      const refundWins = fullyRefunded || current.status === "refunded";
      const isMarketplace = Boolean(
        current.metadata &&
        typeof current.metadata === "object" &&
        (current.metadata as Record<string, unknown>).marketplaceSlug,
      );
      const [row] = await tx
        .update(orders)
        .set({
          ...extra,
          status: refundWins ? "refunded" : "paid",
          fulfillmentStatus: isMarketplace
            ? (refundWins ? "revoked" : "delivered")
            : current.fulfillmentStatus,
          updatedAt: new Date(),
        })
        .where(eq(orders.id, current.id))
        .returning();
      return row;
    });
  }

  async refundOrderByPaymentIntent(stripePaymentIntentId: string): Promise<Order | undefined> {
    return db.transaction(async (tx) => {
      await tx.execute(sql`
        SELECT id FROM orders
        WHERE stripe_payment_intent_id = ${stripePaymentIntentId}
        FOR UPDATE
      `);
      const [current] = await tx
        .select()
        .from(orders)
        .where(eq(orders.stripePaymentIntentId, stripePaymentIntentId));
      if (!current) return undefined;

      const isMarketplace = Boolean(
        current.metadata &&
        typeof current.metadata === "object" &&
        (current.metadata as Record<string, unknown>).marketplaceSlug,
      );
      const [row] = await tx
        .update(orders)
        .set({
          status: "refunded",
          fulfillmentStatus: isMarketplace ? "revoked" : current.fulfillmentStatus,
          updatedAt: new Date(),
        })
        .where(eq(orders.id, current.id))
        .returning();
      return row;
    });
  }

  async getAllOrders(limit = 1000): Promise<Order[]> {
    return db.select().from(orders).orderBy(desc(orders.createdAt)).limit(limit);
  }

  async getOrdersSince(since: Date): Promise<Order[]> {
    return db.select().from(orders)
      .where(gte(orders.createdAt, since))
      .orderBy(desc(orders.createdAt));
  }

  async getOrderStats(): Promise<{ total: number; paid: number; revenue: number; abandoned: number }> {
    // Phase 69 — SQL aggregation; previously loaded the whole orders table.
    const [row] = await db
      .select({
        total: sql<number>`cast(count(*) as int)`,
        paid: sql<number>`cast(count(*) filter (where ${orders.status} = 'paid') as int)`,
        revenue: sql<number>`cast(coalesce(sum(${orders.amountPaid}) filter (where ${orders.status} = 'paid'), 0) as int)`,
        abandoned: sql<number>`cast(count(*) filter (where ${orders.status} = 'initiated') as int)`,
      })
      .from(orders);
    return row ?? { total: 0, paid: 0, revenue: 0, abandoned: 0 };
  }

  // Phase 45 — Reliability & Audit Layer
  async createAuditLog(entry: Omit<InsertAuditLog, "actorLabel"> & { actorLabel?: string }): Promise<AuditLog> {
    const [row] = await db.insert(auditLogs).values({
      actorLabel: entry.actorLabel ?? "admin",
      action: entry.action,
      resourceType: entry.resourceType ?? null,
      resourceId: entry.resourceId ?? null,
      meta: entry.meta ?? null,
    }).returning();
    return row;
  }

  async getAuditLogs(limit = 50): Promise<AuditLog[]> {
    return db.select().from(auditLogs).orderBy(desc(auditLogs.createdAt)).limit(limit);
  }

  async getSystemHealthSummary(): Promise<{ lastLeadAt: Date | null; lastDigestAt: Date | null; totalLeads: number; totalPaidOrders: number; totalAuditActions: number }> {
    const [leads, digests, paidOrders, auditCount] = await Promise.all([
      db.select({ createdAt: chatConversations.createdAt }).from(chatConversations).orderBy(desc(chatConversations.createdAt)).limit(1),
      db.select({ generatedAt: digestReports.generatedAt }).from(digestReports).orderBy(desc(digestReports.generatedAt)).limit(1),
      db.select({ id: orders.id }).from(orders).where(eq(orders.status, "paid")),
      db.select({ id: auditLogs.id }).from(auditLogs),
    ]);
    const [allLeads] = await Promise.all([
      db.select({ id: chatConversations.id }).from(chatConversations),
    ]);
    return {
      lastLeadAt: leads[0]?.createdAt ?? null,
      lastDigestAt: digests[0]?.generatedAt ?? null,
      totalLeads: allLeads.length,
      totalPaidOrders: paidOrders.length,
      totalAuditActions: auditCount.length,
    };
  }

  // Phase 44 — Revenue Attribution Dashboard
  async getRevenueAttributionData(): Promise<{
    monthlySeries: { month: string; stripeRevenue: number; wonRevenue: number; total: number }[];
    byOffer: { name: string; revenue: number; count: number; avgValue: number }[];
    byIntent: { intent: string; revenue: number; count: number }[];
    bySource: { source: string; revenue: number; count: number }[];
    topPaths: { intent: string; offer: string; revenue: number; count: number }[];
    totals: { stripeRevenue: number; wonRevenue: number; combinedRevenue: number; paidOrders: number; wonDeals: number; avgOrderValue: number };
  }> {
    const [paidOrders, allWonSessions] = await Promise.all([
      db.select().from(orders).where(eq(orders.status, "paid")).orderBy(asc(orders.createdAt)),
      db.select({
        intent: chatConversations.intent,
        wonValue: chatConversations.wonValue,
        acceptedOfferSlug: chatConversations.acceptedOfferSlug,
        acceptedOfferSource: chatConversations.acceptedOfferSource,
        updatedAt: chatConversations.updatedAt,
        sessionId: chatConversations.sessionId,
      }).from(chatConversations)
        .where(sql`${chatConversations.pipelineStage} = 'won' AND ${chatConversations.wonValue} IS NOT NULL AND ${chatConversations.wonValue} > 0`),
    ]);

    // M01 fix — exclude won sessions that already have a paid Stripe order to prevent double-counting
    const paidStripeSessionIds = new Set(paidOrders.map((o) => o.sessionId).filter(Boolean));
    const wonSessions = allWonSessions.filter((w) => !paidStripeSessionIds.has(w.sessionId));

    // Build session map for joining orders → intents.
    // Phase 69 — only fetch the sessions actually referenced by paid orders
    // instead of scanning the whole chat table.
    const sessionIntentMap: Record<string, string | null> = {};
    const sessionSourceMap: Record<string, string | null> = {};
    const orderSessionIds = Array.from(
      new Set(paidOrders.map((o) => o.sessionId).filter((x): x is string => !!x))
    );
    const allSessions = orderSessionIds.length > 0
      ? await db.select({
          sessionId: chatConversations.sessionId,
          intent: chatConversations.intent,
          acceptedOfferSource: chatConversations.acceptedOfferSource,
        }).from(chatConversations)
          .where(inArray(chatConversations.sessionId, orderSessionIds))
      : [];
    for (const s of allSessions) {
      sessionIntentMap[s.sessionId] = s.intent;
      sessionSourceMap[s.sessionId] = s.acceptedOfferSource;
    }

    // Monthly series (last 6 months)
    const now = new Date();
    const months: { month: string; start: Date; end: Date }[] = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const end = new Date(d.getFullYear(), d.getMonth() + 1, 0, 23, 59, 59);
      months.push({ month: d.toLocaleDateString("en-US", { month: "short", year: "2-digit" }), start: d, end });
    }

    const monthlySeries = months.map(({ month, start, end }) => {
      const stripeRevenue = paidOrders
        .filter((o) => new Date(o.createdAt) >= start && new Date(o.createdAt) <= end)
        .reduce((s, o) => s + (o.amountPaid ?? 0), 0);
      const wonRevenue = wonSessions
        .filter((s) => new Date(s.updatedAt) >= start && new Date(s.updatedAt) <= end)
        .reduce((s, w) => s + (w.wonValue ?? 0), 0);
      return { month, stripeRevenue, wonRevenue, total: stripeRevenue + wonRevenue };
    });

    // By offer (Stripe orders)
    const offerMap: Record<string, { revenue: number; count: number }> = {};
    for (const o of paidOrders) {
      const name = o.productName ?? "Unknown Offer";
      if (!offerMap[name]) offerMap[name] = { revenue: 0, count: 0 };
      offerMap[name].revenue += o.amountPaid ?? 0;
      offerMap[name].count++;
    }
    const byOffer = Object.entries(offerMap)
      .map(([name, d]) => ({ name, revenue: d.revenue, count: d.count, avgValue: d.count > 0 ? Math.round(d.revenue / d.count) : 0 }))
      .sort((a, b) => b.revenue - a.revenue);

    // By intent (orders joined via sessionId)
    const intentRevMap: Record<string, { revenue: number; count: number }> = {};
    for (const o of paidOrders) {
      const intent = (o.sessionId && sessionIntentMap[o.sessionId]) ?? "direct";
      if (!intentRevMap[intent]) intentRevMap[intent] = { revenue: 0, count: 0 };
      intentRevMap[intent].revenue += o.amountPaid ?? 0;
      intentRevMap[intent].count++;
    }
    // Add won pipeline revenue to intent buckets
    for (const w of wonSessions) {
      const intent = w.intent ?? "direct";
      if (!intentRevMap[intent]) intentRevMap[intent] = { revenue: 0, count: 0 };
      intentRevMap[intent].revenue += w.wonValue ?? 0;
      intentRevMap[intent].count++;
    }
    const byIntent = Object.entries(intentRevMap)
      .map(([intent, d]) => ({ intent, revenue: d.revenue, count: d.count }))
      .sort((a, b) => b.revenue - a.revenue);

    // By source
    const sourceMap: Record<string, { revenue: number; count: number }> = {};
    for (const o of paidOrders) {
      const source = (o.sessionId && sessionSourceMap[o.sessionId]) ?? "direct";
      if (!sourceMap[source]) sourceMap[source] = { revenue: 0, count: 0 };
      sourceMap[source].revenue += o.amountPaid ?? 0;
      sourceMap[source].count++;
    }
    const bySource = Object.entries(sourceMap)
      .map(([source, d]) => ({ source, revenue: d.revenue, count: d.count }))
      .sort((a, b) => b.revenue - a.revenue);

    // Top paths: intent → offer
    const pathMap: Record<string, { revenue: number; count: number }> = {};
    for (const o of paidOrders) {
      const intent = (o.sessionId && sessionIntentMap[o.sessionId]) ?? "direct";
      const offer = o.productName ?? "Unknown";
      const key = `${intent}||${offer}`;
      if (!pathMap[key]) pathMap[key] = { revenue: 0, count: 0 };
      pathMap[key].revenue += o.amountPaid ?? 0;
      pathMap[key].count++;
    }
    const topPaths = Object.entries(pathMap)
      .map(([key, d]) => { const [intent, offer] = key.split("||"); return { intent, offer, revenue: d.revenue, count: d.count }; })
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 8);

    const stripeRevenue = paidOrders.reduce((s, o) => s + (o.amountPaid ?? 0), 0);
    const wonRevenue = wonSessions.reduce((s, w) => s + (w.wonValue ?? 0), 0);
    const combinedRevenue = stripeRevenue + wonRevenue;

    return {
      monthlySeries,
      byOffer,
      byIntent,
      bySource,
      topPaths,
      totals: {
        stripeRevenue,
        wonRevenue,
        combinedRevenue,
        paidOrders: paidOrders.length,
        wonDeals: wonSessions.length,
        avgOrderValue: paidOrders.length > 0 ? Math.round(stripeRevenue / paidOrders.length) : 0,
      },
    };
  }

  // Phase 43 — Offer Recommendation Optimization
  async getOfferMappingOverrides(): Promise<OfferMappingOverride[]> {
    return db.select().from(offerMappingOverrides).orderBy(asc(offerMappingOverrides.intent));
  }

  async setOfferMappingOverride(intent: string, offer: string): Promise<OfferMappingOverride> {
    const existing = await db.select().from(offerMappingOverrides)
      .where(eq(offerMappingOverrides.intent, intent)).limit(1);
    if (existing.length > 0) {
      const [updated] = await db.update(offerMappingOverrides)
        .set({ overrideOffer: offer, isActive: true, updatedAt: new Date() })
        .where(eq(offerMappingOverrides.intent, intent))
        .returning();
      return updated;
    }
    const [created] = await db.insert(offerMappingOverrides)
      .values({ intent, overrideOffer: offer, isActive: true })
      .returning();
    return created;
  }

  async removeOfferMappingOverride(intent: string): Promise<void> {
    await db.delete(offerMappingOverrides).where(eq(offerMappingOverrides.intent, intent));
  }

  async toggleOfferMappingOverride(intent: string, isActive: boolean): Promise<void> {
    await db.update(offerMappingOverrides)
      .set({ isActive, updatedAt: new Date() })
      .where(eq(offerMappingOverrides.intent, intent));
  }

  async getOfferOptimizerData(): Promise<{
    perOffer: Record<string, { recommended: number; accepted: number; acceptanceRate: number; intents: string[] }>;
    perIntent: Record<string, { recommended: number; accepted: number; acceptanceRate: number; topOffer: string | null; currentMapping: string | null; suggestedOffer: string | null }>;
  }> {
    const sessions = await db.select({
      intent: chatConversations.intent,
      recommendedOffer: chatConversations.recommendedOffer,
      acceptedOfferSlug: chatConversations.acceptedOfferSlug,
      recommendedOfferAccepted: chatConversations.recommendedOfferAccepted,
    }).from(chatConversations)
      .where(sql`${chatConversations.recommendedOffer} IS NOT NULL`);

    const perOffer: Record<string, { recommended: number; accepted: number; acceptanceRate: number; intents: string[] }> = {};
    const perIntent: Record<string, {
      recommended: number; accepted: number; acceptanceRate: number;
      topOffer: string | null; currentMapping: string | null; suggestedOffer: string | null;
      _offerCounts: Record<string, { rec: number; acc: number }>;
    }> = {};

    for (const s of sessions) {
      const offer = s.recommendedOffer!;
      const intent = s.intent ?? "unknown";
      const accepted = s.recommendedOfferAccepted ?? false;

      // perOffer aggregation
      if (!perOffer[offer]) perOffer[offer] = { recommended: 0, accepted: 0, acceptanceRate: 0, intents: [] };
      perOffer[offer].recommended++;
      if (accepted) perOffer[offer].accepted++;
      if (!perOffer[offer].intents.includes(intent)) perOffer[offer].intents.push(intent);

      // perIntent aggregation
      if (!perIntent[intent]) perIntent[intent] = {
        recommended: 0, accepted: 0, acceptanceRate: 0,
        topOffer: null, currentMapping: null, suggestedOffer: null,
        _offerCounts: {},
      };
      perIntent[intent].recommended++;
      if (accepted) perIntent[intent].accepted++;
      if (!perIntent[intent]._offerCounts[offer]) perIntent[intent]._offerCounts[offer] = { rec: 0, acc: 0 };
      perIntent[intent]._offerCounts[offer].rec++;
      if (accepted) perIntent[intent]._offerCounts[offer].acc++;
    }

    // Compute acceptance rates + suggested offer (highest acceptance rate among offered options)
    for (const offer of Object.values(perOffer)) {
      offer.acceptanceRate = offer.recommended > 0 ? Math.round((offer.accepted / offer.recommended) * 100) : 0;
    }
    for (const [, intentData] of Object.entries(perIntent)) {
      intentData.acceptanceRate = intentData.recommended > 0
        ? Math.round((intentData.accepted / intentData.recommended) * 100) : 0;
      // Find best-performing offer for this intent
      let bestOffer: string | null = null;
      let bestRate = -1;
      for (const [offerName, counts] of Object.entries(intentData._offerCounts)) {
        const rate = counts.rec > 0 ? counts.acc / counts.rec : 0;
        if (rate > bestRate) { bestRate = rate; bestOffer = offerName; }
      }
      intentData.topOffer = bestOffer;
      intentData.suggestedOffer = bestOffer;
    }

    // Strip internal _offerCounts before returning
    const cleanPerIntent: Record<string, { recommended: number; accepted: number; acceptanceRate: number; topOffer: string | null; currentMapping: string | null; suggestedOffer: string | null }> = {};
    for (const [intent, data] of Object.entries(perIntent)) {
      const { _offerCounts: _ignored, ...rest } = data;
      cleanPerIntent[intent] = rest;
    }

    return { perOffer, perIntent: cleanPerIntent };
  }

  // Phase 42 — Follow-Up Automation
  async markFollowupSent(sessionId: string, newDueDate: Date): Promise<void> {
    const conv = await db.select({ followupCount: chatConversations.followupCount })
      .from(chatConversations).where(eq(chatConversations.sessionId, sessionId)).limit(1);
    const currentCount = conv[0]?.followupCount ?? 0;
    await db.update(chatConversations)
      .set({
        lastFollowupSentAt: new Date(),
        followupCount: currentCount + 1,
        followupDueDate: newDueDate,
      })
      .where(eq(chatConversations.sessionId, sessionId));
  }

  async getReminderQueue(): Promise<{ overdue: ChatConversationLite[]; silentHot: ChatConversationLite[] }> {
    const now = new Date();
    const threeDaysAgo = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000);
    // M04 fix — removed email-only filter so hot leads without a captured email still appear;
    // the UI already reads capturedEmail/leadEmail from each lead to decide which CTA to show.
    // Phase 69 — filters pushed into SQL (previously loaded the whole table
    // incl. transcripts); light columns only; top 200 by lead score each.
    const openStage = sql`(${chatConversations.pipelineStage} is null or ${chatConversations.pipelineStage} not in ('won', 'lost', 'closed'))`;

    const [overdue, silentHot] = await Promise.all([
      db.select(chatConversationLiteColumns).from(chatConversations)
        .where(sql`${chatConversations.followupDueDate} is not null
          and ${chatConversations.followupDueDate} < ${now}
          and ${openStage}`)
        .orderBy(desc(chatConversations.leadScore))
        .limit(200),
      db.select(chatConversationLiteColumns).from(chatConversations)
        .where(sql`coalesce(${chatConversations.leadScore}, 0) >= 50
          and coalesce(${chatConversations.lastActivityAt}, ${chatConversations.updatedAt}) < ${threeDaysAgo}
          and (${chatConversations.followupDueDate} is null or ${chatConversations.followupDueDate} >= ${now})
          and ${openStage}`)
        .orderBy(desc(chatConversations.leadScore))
        .limit(200),
    ]);

    return { overdue, silentHot };
  }

  // Phase 41 — Conversion Analytics
  async markOfferAccepted(sessionId: string, offerSlug: string, source: string): Promise<void> {
    await db.update(chatConversations)
      .set({ recommendedOfferAccepted: true, acceptedOfferSlug: offerSlug, acceptedOfferSource: source })
      .where(eq(chatConversations.sessionId, sessionId));
  }

  async getConversionFunnel() {
    // Phase 69 — SQL aggregation; previously loaded every chat row
    // (incl. transcripts), every order, and every booking into memory.
    const [[chatRow], [orderRow], [bookingRow]] = await Promise.all([
      db.select({
        totalSessions: sql<number>`cast(count(*) as int)`,
        withIntent: sql<number>`cast(count(*) filter (where ${chatConversations.intent} is not null and ${chatConversations.intent} <> '') as int)`,
        emailCaptured: sql<number>`cast(count(*) filter (where coalesce(${chatConversations.capturedEmail}, '') <> '' or coalesce(${chatConversations.leadEmail}, '') <> '') as int)`,
        qualified: sql<number>`cast(count(*) filter (where ${chatConversations.pipelineStage} in ('qualified', 'booked', 'won', 'converted')) as int)`,
      }).from(chatConversations),
      db.select({
        paidOrders: sql<number>`cast(count(*) filter (where ${orders.status} = 'paid') as int)`,
      }).from(orders),
      db.select({
        booked: sql<number>`cast(count(*) as int)`,
      }).from(bookings),
    ]);
    const totalSessions = chatRow?.totalSessions ?? 0;
    const withIntent = chatRow?.withIntent ?? 0;
    const emailCaptured = chatRow?.emailCaptured ?? 0;
    const qualified = chatRow?.qualified ?? 0;
    const booked = bookingRow?.booked ?? 0;
    const paidOrders = orderRow?.paidOrders ?? 0;
    const r = (n: number) => (totalSessions ? Math.round((n / totalSessions) * 100) : 0);
    return {
      totalSessions, withIntent, emailCaptured, qualified, booked, paidOrders,
      stages: [
        { name: "Chat Sessions", count: totalSessions, rate: 100 },
        { name: "Intent Classified", count: withIntent, rate: r(withIntent) },
        { name: "Email Captured", count: emailCaptured, rate: r(emailCaptured) },
        { name: "Qualified", count: qualified, rate: r(qualified) },
        { name: "Booked", count: booked, rate: r(booked) },
        { name: "Won / Paid", count: paidOrders, rate: r(paidOrders) },
      ],
    };
  }

  async getConversionAnalytics() {
    // Phase 69 — light chat rows (no transcripts); bookings/consultations are
    // small and bounded reads.
    const all = await db.select(chatConversationLiteColumns).from(chatConversations)
      .orderBy(desc(chatConversations.updatedAt)).limit(10000);
    const allBookings = await db.select().from(bookings).orderBy(desc(bookings.createdAt)).limit(2000);
    const allConsultations = await db.select().from(consultations);

    // By intent
    const intentGroups = new Map<string, typeof all>();
    for (const s of all) {
      const key = s.intent ?? "unclassified";
      if (!intentGroups.has(key)) intentGroups.set(key, []);
      intentGroups.get(key)!.push(s);
    }
    const byIntent: Record<string, any> = {};
    for (const [intent, sessions] of Array.from(intentGroups.entries())) {
      const total = sessions.length;
      const qualified = sessions.filter((s) => ["qualified", "booked", "won", "converted"].includes(s.pipelineStage)).length;
      const booked = sessions.filter((s) => ["booked", "won", "converted"].includes(s.pipelineStage)).length;
      const won = sessions.filter((s) => s.pipelineStage === "won").length;
      const offered = sessions.filter((s) => s.recommendedOffer).length;
      const accepted = sessions.filter((s) => s.recommendedOfferAccepted).length;
      byIntent[intent] = {
        total,
        qualified, qualifiedRate: total ? Math.round((qualified / total) * 100) : 0,
        booked, bookedRate: total ? Math.round((booked / total) * 100) : 0,
        won, wonRate: total ? Math.round((won / total) * 100) : 0,
        offered, accepted, offerAcceptanceRate: offered ? Math.round((accepted / offered) * 100) : 0,
      };
    }

    // Offer acceptance breakdown
    const offerAcceptance: Record<string, any> = {};
    for (const s of all.filter((x) => x.recommendedOffer)) {
      const offer = s.recommendedOffer!;
      if (!offerAcceptance[offer]) {
        offerAcceptance[offer] = { timesRecommended: 0, timesAccepted: 0, bySource: { AI: 0, page: 0, direct: 0, dashboard: 0 } };
      }
      offerAcceptance[offer].timesRecommended++;
      if (s.recommendedOfferAccepted) {
        offerAcceptance[offer].timesAccepted++;
        const src = (s.acceptedOfferSource as string) ?? "direct";
        offerAcceptance[offer].bySource[src] = (offerAcceptance[offer].bySource[src] ?? 0) + 1;
      }
    }
    for (const key of Object.keys(offerAcceptance)) {
      const row = offerAcceptance[key];
      row.acceptanceRate = row.timesRecommended ? Math.round((row.timesAccepted / row.timesRecommended) * 100) : 0;
    }

    // Consultation win rates
    const byConsultation: Record<string, any> = {};
    for (const c of allConsultations) {
      const cBookings = allBookings.filter((b) => b.consultationId === c.id);
      const confirmed = cBookings.filter((b) => b.status === "confirmed" || b.status === "completed").length;
      byConsultation[String(c.id)] = {
        title: c.title,
        total: cBookings.length,
        confirmed,
        confirmRate: cBookings.length ? Math.round((confirmed / cBookings.length) * 100) : 0,
      };
    }
    return { byIntent, offerAcceptance, byConsultation };
  }

  async getUrgencyDashboard() {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const weekStart = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    // Phase 69 — light chat rows (no transcripts); other reads are slim columns.
    const all = await db.select(chatConversationLiteColumns).from(chatConversations)
      .orderBy(desc(chatConversations.updatedAt)).limit(10000);
    const allBookings = await db.select({ id: bookings.id, status: bookings.status }).from(bookings);
    const allOrders = await db.select({ id: orders.id, status: orders.status, updatedAt: orders.updatedAt }).from(orders);
    const allContacts = await db.select({ id: contactMessages.id, repliedAt: contactMessages.repliedAt }).from(contactMessages);

    const overdueHotLeads = all.filter((s) =>
      (s.leadScore ?? 0) >= 50 &&
      s.followupDueDate &&
      new Date(s.followupDueDate) < now &&
      !["won", "lost"].includes(s.pipelineStage)
    ).length;

    const newQualifiedLeads = all.filter((s) => {
      if (s.pipelineStage !== "qualified") return false;
      const history = (s.stageHistory as any[]) ?? [];
      const lastQual = [...history].reverse().find((h: any) => h.stage === "qualified");
      return lastQual && new Date(lastQual.timestamp) >= oneDayAgo;
    }).length;

    const pendingBookings = allBookings.filter((b) => b.status === "pending").length;
    const paidOrdersToday = allOrders.filter((o) => o.status === "paid" && new Date(o.updatedAt) >= todayStart).length;
    const unrepliedContacts = allContacts.filter((c) => !c.repliedAt).length;

    const thisWeekLeads = all.filter((s) => s.recommendedOffer && new Date(s.updatedAt) >= weekStart);
    const offerCounts = new Map<string, number>();
    for (const s of thisWeekLeads) {
      const o = s.recommendedOffer!;
      offerCounts.set(o, (offerCounts.get(o) ?? 0) + 1);
    }
    let topRecommendedOffer: string | null = null;
    let topCount = 0;
    for (const [o, c] of Array.from(offerCounts.entries())) {
      if (c > topCount) { topCount = c; topRecommendedOffer = o; }
    }
    return { overdueHotLeads, newQualifiedLeads, pendingBookings, paidOrdersToday, unrepliedContacts, topRecommendedOffer };
  }

  // Phase 39 — Digest Reports
  async saveDigestReport(data: {
    weekStart: Date; weekEnd: Date; narrative: string;
    topIntents: any; hotLeadsCount: number; qualifiedCount: number;
    bookedCount: number; wonValue: number; followupsDue: number;
    unansweredHotLeads: number; topRecommendedOffer: string | null;
    knowledgeBackedChats: number; supportPatterns: string | null;
    contentOpportunities: string | null; conversionByIntent: any;
  }): Promise<DigestReport> {
    const [row] = await db.insert(digestReports).values(data as any).returning();
    return row;
  }

  async getLatestDigest(): Promise<DigestReport | null> {
    const [row] = await db
      .select()
      .from(digestReports)
      .orderBy(desc(digestReports.generatedAt))
      .limit(1);
    return row ?? null;
  }

  async getAllDigests(limit = 100): Promise<DigestReport[]> {
    return db.select().from(digestReports).orderBy(desc(digestReports.generatedAt)).limit(limit);
  }

  // Phase 39 — Dashboard Intelligence KPIs
  async getDashboardIntelligence(): Promise<{
    qualifiedCount: number;
    bookedThisWeek: number;
    wonThisMonth: number;
    overdueFollowups: number;
    topRecommendedOffer: string | null;
    knowledgeBackedChats: number;
    conversionByIntent: Record<string, { total: number; won: number; rate: number }>;
    overdueLeads: { sessionId: string; leadName: string | null; leadEmail: string | null; intent: string | null; followupDueDate: Date | null }[];
  }> {
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    // Phase 69 — light chat rows (no transcripts).
    const all = await db.select(chatConversationLiteColumns).from(chatConversations)
      .orderBy(desc(chatConversations.updatedAt)).limit(10000);

    const qualifiedCount = all.filter((l) =>
      ["qualified", "booked", "won", "converted"].includes(l.pipelineStage)
    ).length;

    const bookedThisWeek = all.filter(
      (l) => l.pipelineStage === "booked" && l.lastActivityAt && new Date(l.lastActivityAt) >= weekAgo
    ).length;

    const wonThisMonth = all.filter(
      (l) =>
        (l.pipelineStage === "won" || l.pipelineStage === "converted") &&
        l.lastActivityAt &&
        new Date(l.lastActivityAt) >= monthAgo
    ).length;

    const overdueLeads = all.filter(
      (l) =>
        l.followupDueDate &&
        new Date(l.followupDueDate) < now &&
        !["won", "lost", "converted"].includes(l.pipelineStage)
    );
    const overdueFollowups = overdueLeads.length;

    // Top recommended offer among hot/priority leads
    const offerMap = new Map<string, number>();
    for (const l of all) {
      if (l.recommendedOffer && (l.leadScore ?? 0) >= 50) {
        offerMap.set(l.recommendedOffer, (offerMap.get(l.recommendedOffer) ?? 0) + 1);
      }
    }
    const topRecommendedOffer = offerMap.size > 0
      ? Array.from(offerMap.entries()).sort((a, b) => b[1] - a[1])[0][0]
      : null;

    const knowledgeBackedChats = all.filter((l) => l.sessionSummary).length;

    // Conversion by intent
    const intentTotals = new Map<string, number>();
    const intentWons = new Map<string, number>();
    for (const l of all) {
      if (!l.intent) continue;
      intentTotals.set(l.intent, (intentTotals.get(l.intent) ?? 0) + 1);
      if (l.pipelineStage === "won" || l.pipelineStage === "converted") {
        intentWons.set(l.intent, (intentWons.get(l.intent) ?? 0) + 1);
      }
    }
    const conversionByIntent: Record<string, { total: number; won: number; rate: number }> = {};
    for (const [intent, total] of Array.from(intentTotals.entries())) {
      const won = intentWons.get(intent) ?? 0;
      conversionByIntent[intent] = { total, won, rate: total > 0 ? Math.round((won / total) * 100) : 0 };
    }

    return {
      qualifiedCount,
      bookedThisWeek,
      wonThisMonth,
      overdueFollowups,
      topRecommendedOffer,
      knowledgeBackedChats,
      conversionByIntent,
      overdueLeads: overdueLeads.map((l) => ({
        sessionId: l.sessionId,
        leadName: l.leadName ?? l.capturedName,
        leadEmail: l.leadEmail ?? l.capturedEmail,
        intent: l.intent,
        followupDueDate: l.followupDueDate,
      })),
    };
  }

  async getAutomationSetting(key: string): Promise<string | null> {
    const [row] = await db.select().from(automationSettings).where(eq(automationSettings.key, key)).limit(1);
    return row?.value ?? null;
  }

  async setAutomationSetting(key: string, value: string): Promise<void> {
    await db.insert(automationSettings)
      .values({ key, value, updatedAt: new Date() })
      .onConflictDoUpdate({ target: automationSettings.key, set: { value, updatedAt: new Date() } });
  }

  async getDashboardSummary() {
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    // Phase 69 — light chat rows (no transcripts) + slim columns elsewhere.
    const [allLeads, allOrders, allSubscribers, allContacts, allBookings] = await Promise.all([
      db.select(chatConversationLiteColumns).from(chatConversations)
        .orderBy(desc(chatConversations.updatedAt)).limit(10000),
      db.select({ status: orders.status, amountPaid: orders.amountPaid }).from(orders),
      db.select({ id: newsletterSubscribers.id }).from(newsletterSubscribers),
      db.select({ id: contactMessages.id, repliedAt: contactMessages.repliedAt }).from(contactMessages),
      db.select({ id: bookings.id, status: bookings.status }).from(bookings),
    ]);

    const paidOrders = allOrders.filter((o) => o.status === "paid");
    const stripeRevenue = paidOrders.reduce((s, o) => s + (o.amountPaid ?? 0), 0);

    const intentCounts = new Map<string, number>();
    const offerCounts = new Map<string, number>();
    for (const l of allLeads) {
      if (l.intent) intentCounts.set(l.intent, (intentCounts.get(l.intent) ?? 0) + 1);
      if (l.recommendedOffer && (l.leadScore ?? 0) >= 50)
        offerCounts.set(l.recommendedOffer, (offerCounts.get(l.recommendedOffer) ?? 0) + 1);
    }
    const topIntent = intentCounts.size > 0
      ? Array.from(intentCounts.entries()).sort((a, b) => b[1] - a[1])[0][0]
      : null;
    const topRecommendedOffer = offerCounts.size > 0
      ? Array.from(offerCounts.entries()).sort((a, b) => b[1] - a[1])[0][0]
      : null;

    return {
      leads: {
        total: allLeads.length,
        emailCaptured: allLeads.filter((l) => l.capturedEmail || l.leadEmail).length,
        hot: allLeads.filter((l) => l.leadTemperature === "hot" || l.leadTemperature === "priority").length,
        qualified: allLeads.filter((l) => ["qualified", "booked", "won", "converted"].includes(l.pipelineStage)).length,
        bookedThisWeek: allLeads.filter((l) => l.pipelineStage === "booked" && l.lastActivityAt && new Date(l.lastActivityAt) >= weekAgo).length,
        wonThisMonth: allLeads.filter((l) => ["won", "converted"].includes(l.pipelineStage) && l.lastActivityAt && new Date(l.lastActivityAt) >= monthAgo).length,
      },
      revenue: {
        totalPaid: stripeRevenue,
        paidOrders: paidOrders.length,
        avgOrderValue: paidOrders.length > 0 ? Math.round(stripeRevenue / paidOrders.length) : 0,
        abandoned: allOrders.filter((o) => o.status === "initiated").length,
      },
      engagement: {
        newsletterSubscribers: allSubscribers.length,
        contactForms: allContacts.length,
        unrepliedContacts: allContacts.filter((c) => !c.repliedAt).length,
        pendingBookings: allBookings.filter((b) => b.status === "pending").length,
      },
      topIntent,
      topRecommendedOffer,
      generatedAt: now.toISOString(),
    };
  }

  // ── Phase 49 — Automation Jobs ──────────────────────────────────────────────

  async getAutomationJob(jobKey: string): Promise<AutomationJob | null> {
    const rows = await db.select().from(automationJobs).where(eq(automationJobs.jobKey, jobKey)).limit(1);
    return rows[0] ?? null;
  }

  async getAutomationJobs(): Promise<AutomationJob[]> {
    return db.select().from(automationJobs).orderBy(asc(automationJobs.jobGroup), asc(automationJobs.jobKey));
  }

  async upsertAutomationJob(jobKey: string, patch: Partial<InsertAutomationJob>): Promise<AutomationJob> {
    const existing = await db.select().from(automationJobs).where(eq(automationJobs.jobKey, jobKey)).limit(1);
    if (existing[0]) {
      const [updated] = await db.update(automationJobs)
        .set({ ...patch, updatedAt: new Date() })
        .where(eq(automationJobs.jobKey, jobKey))
        .returning();
      return updated;
    }
    const [created] = await db.insert(automationJobs)
      .values({
        jobKey,
        jobGroup: patch.jobGroup ?? "autonomous",
        status: patch.status ?? "idle",
        isEnabled: patch.isEnabled ?? true,
        cadenceMinutes: patch.cadenceMinutes ?? null,
        nextRunAt: patch.nextRunAt ?? null,
      })
      .returning();
    return created;
  }

  async createAutomationJobLog(input: InsertAutomationJobLog): Promise<void> {
    await db.insert(automationJobLogs).values(input);
  }

  async getAutomationJobLogs(jobKey: string, limit = 50): Promise<AutomationJobLog[]> {
    return db.select().from(automationJobLogs)
      .where(eq(automationJobLogs.jobKey, jobKey))
      .orderBy(desc(automationJobLogs.startedAt))
      .limit(limit);
  }

  // ── Phase 53 — QA Sentinel reports ──────────────────────────────────────────

  async createQaSentinelReport(input: InsertQaSentinelReport): Promise<QaSentinelReport> {
    const [created] = await db.insert(qaSentinelReports).values(input).returning();
    return created;
  }

  async getLatestQaSentinelReport(): Promise<QaSentinelReport | null> {
    const [row] = await db.select().from(qaSentinelReports)
      .orderBy(desc(qaSentinelReports.createdAt))
      .limit(1);
    return row ?? null;
  }

  async getQaSentinelReports(limit = 50): Promise<QaSentinelReport[]> {
    return db.select().from(qaSentinelReports)
      .orderBy(desc(qaSentinelReports.createdAt))
      .limit(limit);
  }

  // ── Phase 54 — Recovery reports ─────────────────────────────────────────────

  async createRecoveryReport(input: InsertRecoveryReport): Promise<RecoveryReport> {
    const [created] = await db.insert(recoveryReports).values(input).returning();
    return created;
  }

  async getLatestRecoveryReport(): Promise<RecoveryReport | null> {
    const [row] = await db.select().from(recoveryReports)
      .orderBy(desc(recoveryReports.createdAt))
      .limit(1);
    return row ?? null;
  }

  async getRecoveryReports(limit = 50): Promise<RecoveryReport[]> {
    return db.select().from(recoveryReports)
      .orderBy(desc(recoveryReports.createdAt))
      .limit(limit);
  }

  // ── Phase 56 — Growth Intelligence ──────────────────────────────────────────

  async createGrowthReport(input: InsertGrowthIntelligenceReport): Promise<GrowthIntelligenceReport> {
    const [row] = await db.insert(growthIntelligenceReports).values(input).returning();
    return row;
  }

  async getLatestGrowthReport(): Promise<GrowthIntelligenceReport | null> {
    const [row] = await db.select().from(growthIntelligenceReports)
      .orderBy(desc(growthIntelligenceReports.createdAt))
      .limit(1);
    return row ?? null;
  }

  async getGrowthReports(limit = 20): Promise<GrowthIntelligenceReport[]> {
    return db.select().from(growthIntelligenceReports)
      .orderBy(desc(growthIntelligenceReports.createdAt))
      .limit(limit);
  }

  async createGrowthRecommendation(input: InsertGrowthRecommendation): Promise<GrowthRecommendation> {
    const [row] = await db.insert(growthRecommendations).values(input).returning();
    return row;
  }

  async listGrowthRecommendations(status?: string, limit = 50): Promise<GrowthRecommendation[]> {
    const q = db.select().from(growthRecommendations)
      .orderBy(desc(growthRecommendations.createdAt))
      .limit(limit);
    if (status) return q.where(eq(growthRecommendations.status, status));
    return q;
  }

  async getGrowthRecommendation(id: number): Promise<GrowthRecommendation | null> {
    const [row] = await db.select().from(growthRecommendations)
      .where(eq(growthRecommendations.id, id));
    return row ?? null;
  }

  async updateGrowthRecommendationStatus(
    id: number,
    status: "approved" | "rejected" | "applied" | "pending",
    decidedBy: string,
    notes?: string
  ): Promise<GrowthRecommendation> {
    const [row] = await db.update(growthRecommendations)
      .set({ status, decidedBy, decidedAt: new Date(), notes: notes ?? null })
      .where(eq(growthRecommendations.id, id))
      .returning();
    return row;
  }

  // ── Phase 57 — Experiment Orchestrator ─────────────────────────────────────

  async createExperiment(input: InsertExperiment): Promise<Experiment> {
    const [row] = await db.insert(experiments).values(input).returning();
    return row;
  }

  async getExperiment(id: number): Promise<Experiment | null> {
    const [row] = await db.select().from(experiments).where(eq(experiments.id, id));
    return row ?? null;
  }

  async getExperimentByKey(key: string): Promise<Experiment | null> {
    const [row] = await db.select().from(experiments).where(eq(experiments.experimentKey, key));
    return row ?? null;
  }

  async listExperiments(status?: string, limit = 100): Promise<Experiment[]> {
    const q = db.select().from(experiments).orderBy(desc(experiments.createdAt)).limit(limit);
    if (status) return q.where(eq(experiments.status, status));
    return q;
  }

  async updateExperiment(id: number, patch: Partial<Experiment>): Promise<Experiment> {
    const [row] = await db.update(experiments).set(patch as any).where(eq(experiments.id, id)).returning();
    return row;
  }

  async getExperimentAssignment(experimentId: number, subjectKey: string): Promise<ExperimentAssignment | null> {
    const [row] = await db.select().from(experimentAssignments)
      .where(and(eq(experimentAssignments.experimentId, experimentId), eq(experimentAssignments.subjectKey, subjectKey)));
    return row ?? null;
  }

  async getOrCreateExperimentAssignment(experimentId: number, subjectKey: string, variantKey: string): Promise<ExperimentAssignment> {
    const existing = await this.getExperimentAssignment(experimentId, subjectKey);
    if (existing) return existing;
    try {
      const [row] = await db.insert(experimentAssignments)
        .values({ experimentId, subjectKey, variantKey })
        .returning();
      return row;
    } catch {
      // race: another request wrote first
      const again = await this.getExperimentAssignment(experimentId, subjectKey);
      if (again) return again;
      throw new Error("Could not assign variant");
    }
  }

  async recordExperimentEvent(
    experimentId: number,
    variantKey: string,
    subjectKey: string,
    eventType: string,
    value?: number | null
  ): Promise<void> {
    await db.insert(experimentEvents).values({
      experimentId, variantKey, subjectKey, eventType, value: value ?? null,
    });
  }

  // ── Phase 58 — Personalization ─────────────────────────────────────────────

  async listPersonalizationSegments(): Promise<PersonalizationSegment[]> {
    return db.select().from(personalizationSegments).orderBy(desc(personalizationSegments.priority), asc(personalizationSegments.id));
  }

  async upsertPersonalizationSegment(input: InsertPersonalizationSegment): Promise<PersonalizationSegment> {
    const existing = await db.select().from(personalizationSegments).where(eq(personalizationSegments.segmentKey, input.segmentKey));
    if (existing[0]) {
      const [row] = await db.update(personalizationSegments).set(input as any).where(eq(personalizationSegments.id, existing[0].id)).returning();
      return row;
    }
    const [row] = await db.insert(personalizationSegments).values(input as any).returning();
    return row;
  }

  async getPersonalizationProfile(subjectKey: string): Promise<PersonalizationProfile | null> {
    const [row] = await db.select().from(personalizationProfiles).where(eq(personalizationProfiles.subjectKey, subjectKey));
    return row ?? null;
  }

  async upsertPersonalizationProfile(input: { subjectKey: string; segmentKey: string; behavioralScore: number; intent: string; funnelStage: string; signals: Record<string, any> }): Promise<PersonalizationProfile> {
    const existing = await this.getPersonalizationProfile(input.subjectKey);
    if (existing) {
      const [row] = await db.update(personalizationProfiles).set({
        segmentKey: input.segmentKey,
        behavioralScore: input.behavioralScore,
        intent: input.intent,
        funnelStage: input.funnelStage,
        signals: input.signals as any,
        updatedAt: new Date(),
      }).where(eq(personalizationProfiles.id, existing.id)).returning();
      return row;
    }
    const [row] = await db.insert(personalizationProfiles).values({
      subjectKey: input.subjectKey,
      segmentKey: input.segmentKey,
      behavioralScore: input.behavioralScore,
      intent: input.intent,
      funnelStage: input.funnelStage,
      signals: input.signals as any,
    }).returning();
    return row;
  }

  async listPersonalizationRules(status?: string, surface?: string): Promise<PersonalizationRule[]> {
    const conds: any[] = [];
    if (status) conds.push(eq(personalizationRules.status, status));
    if (surface) conds.push(eq(personalizationRules.surface, surface));
    const q = db.select().from(personalizationRules).orderBy(desc(personalizationRules.createdAt)).limit(500);
    if (conds.length === 0) return q;
    if (conds.length === 1) return q.where(conds[0]);
    return q.where(and(...conds));
  }

  async getPersonalizationRule(id: number): Promise<PersonalizationRule | null> {
    const [row] = await db.select().from(personalizationRules).where(eq(personalizationRules.id, id));
    return row ?? null;
  }

  async findActivePersonalizationRule(surface: string, segmentKey: string): Promise<PersonalizationRule | null> {
    const [row] = await db.select().from(personalizationRules)
      .where(and(
        eq(personalizationRules.surface, surface),
        eq(personalizationRules.segmentKey, segmentKey),
        eq(personalizationRules.status, "active"),
      ))
      .orderBy(desc(personalizationRules.priority), desc(personalizationRules.decidedAt))
      .limit(1);
    return row ?? null;
  }

  async createPersonalizationRule(input: InsertPersonalizationRule): Promise<PersonalizationRule> {
    const [row] = await db.insert(personalizationRules).values(input as any).returning();
    return row;
  }

  async updatePersonalizationRule(id: number, patch: Partial<PersonalizationRule>): Promise<PersonalizationRule> {
    const [row] = await db.update(personalizationRules).set(patch as any).where(eq(personalizationRules.id, id)).returning();
    return row;
  }

  async deactivateOtherPersonalizationRules(surface: string, segmentKey: string, exceptId: number): Promise<void> {
    // Wrap in a transaction so deactivation + the eventual activation form an
    // atomic swap. Combined with the partial UNIQUE INDEX
    // personalization_rules_one_active_idx (surface, segment_key) WHERE status='active',
    // this guarantees at most one active rule per (surface, segment) under concurrency.
    await db.transaction(async (tx) => {
      await tx.update(personalizationRules).set({ status: "inactive" as any }).where(and(
        eq(personalizationRules.surface, surface),
        eq(personalizationRules.segmentKey, segmentKey),
        eq(personalizationRules.status, "active"),
        ne(personalizationRules.id, exceptId),
      ));
    });
  }

  async recordPersonalizationEvent(input: { subjectKey: string; segmentKey: string; surface: string; ruleId: number | null; eventType: string; value: number | null }): Promise<void> {
    await db.insert(personalizationEvents).values(input as any);
  }

  async getPersonalizationEventStats(surface?: string): Promise<Array<{ surface: string; segmentKey: string; views: number; clicks: number; conversions: number; ctr: number; cvr: number; revenueCents: number }>> {
    const rows = surface
      ? await db.execute(sql`
          SELECT surface, segment_key AS "segmentKey",
            COALESCE(SUM(CASE WHEN event_type = 'view' THEN 1 ELSE 0 END), 0)::int AS views,
            COALESCE(SUM(CASE WHEN event_type = 'click' THEN 1 ELSE 0 END), 0)::int AS clicks,
            COALESCE(SUM(CASE WHEN event_type = 'conversion' THEN 1 ELSE 0 END), 0)::int AS conversions,
            COALESCE(SUM(CASE WHEN event_type = 'conversion' THEN value ELSE 0 END), 0)::int AS "revenueCents"
          FROM personalization_events
          WHERE surface = ${surface}
          GROUP BY surface, segment_key
          ORDER BY surface, segment_key
        `)
      : await db.execute(sql`
          SELECT surface, segment_key AS "segmentKey",
            COALESCE(SUM(CASE WHEN event_type = 'view' THEN 1 ELSE 0 END), 0)::int AS views,
            COALESCE(SUM(CASE WHEN event_type = 'click' THEN 1 ELSE 0 END), 0)::int AS clicks,
            COALESCE(SUM(CASE WHEN event_type = 'conversion' THEN 1 ELSE 0 END), 0)::int AS conversions,
            COALESCE(SUM(CASE WHEN event_type = 'conversion' THEN value ELSE 0 END), 0)::int AS "revenueCents"
          FROM personalization_events
          GROUP BY surface, segment_key
          ORDER BY surface, segment_key
        `);
    const arr: any[] = (rows as any)?.rows ?? (Array.isArray(rows) ? (rows as any) : []);
    return arr.map((r: any) => {
      const views = Number(r.views) || 0;
      const clicks = Number(r.clicks) || 0;
      const conversions = Number(r.conversions) || 0;
      return {
        surface: r.surface,
        segmentKey: r.segmentKey,
        views, clicks, conversions,
        revenueCents: Number(r.revenueCents) || 0,
        ctr: views > 0 ? Math.round((clicks / views) * 10000) / 10000 : 0,
        cvr: views > 0 ? Math.round((conversions / views) * 10000) / 10000 : 0,
      };
    });
  }

  async getPersonalizationProfileCounts(): Promise<Array<{ segmentKey: string; count: number; avgScore: number }>> {
    const rows = await db.execute(sql`
      SELECT segment_key AS "segmentKey", COUNT(*)::int AS count,
             COALESCE(AVG(behavioral_score), 0)::float AS "avgScore"
      FROM personalization_profiles
      GROUP BY segment_key
      ORDER BY count DESC
    `);
    const arr: any[] = (rows as any)?.rows ?? (Array.isArray(rows) ? (rows as any) : []);
    return arr.map((r: any) => ({
      segmentKey: r.segmentKey,
      count: Number(r.count) || 0,
      avgScore: Math.round(Number(r.avgScore) * 10) / 10,
    }));
  }

  // ── Phase 59 — Revenue Command Center ──────────────────────────────────────

  async listRecentOrders(windowDays: number): Promise<Order[]> {
    const since = new Date(Date.now() - windowDays * 86400_000);
    return db.select().from(orders).where(gte(orders.createdAt, since)).orderBy(desc(orders.createdAt)).limit(2000);
  }

  async createRevenueCommandReport(input: InsertRevenueCommandReport): Promise<RevenueCommandReport> {
    const [row] = await db.insert(revenueCommandReports).values(input as any).returning();
    return row;
  }

  async getLatestRevenueCommandReport(): Promise<RevenueCommandReport | null> {
    const [row] = await db.select().from(revenueCommandReports).orderBy(desc(revenueCommandReports.createdAt)).limit(1);
    return row ?? null;
  }

  async listRevenueAlerts(status?: string, limit = 100): Promise<RevenueAlert[]> {
    const q = db.select().from(revenueAlerts).orderBy(desc(revenueAlerts.createdAt)).limit(limit);
    if (status) return q.where(eq(revenueAlerts.status, status));
    return q;
  }

  async createRevenueAlert(input: InsertRevenueAlert): Promise<RevenueAlert | null> {
    // ON CONFLICT DO NOTHING on the partial unique (alert_type, title) WHERE status='open'.
    // Returns null when a duplicate open alert already exists — engine treats as dedup.
    const [row] = await db.insert(revenueAlerts).values(input as any).onConflictDoNothing().returning();
    return row ?? null;
  }

  async acknowledgeRevenueAlert(id: number, ackedBy: string): Promise<RevenueAlert> {
    const [row] = await db.update(revenueAlerts).set({
      status: "acknowledged", acknowledgedAt: new Date(), acknowledgedBy: ackedBy,
    }).where(eq(revenueAlerts.id, id)).returning();
    if (!row) throw new Error("Alert not found");
    return row;
  }

  // ── Phase 60 — Orchestrator ─────────────────────────────────────────────────

  async upsertOrchestratorMemory(input: InsertOrchestratorMemory): Promise<OrchestratorMemory> {
    const [row] = await db.insert(orchestratorMemory)
      .values(input as any)
      .onConflictDoUpdate({
        target: [orchestratorMemory.scope, orchestratorMemory.key],
        set: { value: input.value as any, confidence: input.confidence as any, memoryType: input.memoryType as any, updatedAt: new Date() },
      })
      .returning();
    return row;
  }

  async listOrchestratorMemory(scope?: string, limit = 200): Promise<OrchestratorMemory[]> {
    const q = db.select().from(orchestratorMemory).orderBy(desc(orchestratorMemory.updatedAt)).limit(limit);
    if (scope) return q.where(eq(orchestratorMemory.scope, scope));
    return q;
  }

  async createOrchestratorWorkflow(input: InsertOrchestratorWorkflow): Promise<OrchestratorWorkflow> {
    const [row] = await db.insert(orchestratorWorkflows).values(input as any).returning();
    return row;
  }

  async getOrchestratorWorkflow(id: number): Promise<OrchestratorWorkflow | null> {
    const [row] = await db.select().from(orchestratorWorkflows).where(eq(orchestratorWorkflows.id, id)).limit(1);
    return row ?? null;
  }

  async updateOrchestratorWorkflow(id: number, patch: Partial<OrchestratorWorkflow>): Promise<OrchestratorWorkflow> {
    const [row] = await db.update(orchestratorWorkflows).set(patch as any).where(eq(orchestratorWorkflows.id, id)).returning();
    if (!row) throw new Error("Workflow not found");
    return row;
  }

  /**
   * Atomic claim: transition `queued|approved|retrying` → `running` for exactly one caller.
   * Returns the claimed row, or null if another worker already claimed it (or the row
   * is in a terminal/pending state). Prevents the lost-update race the in-process lock
   * alone cannot defend against under future multi-node deploys.
   */
  async claimOrchestratorWorkflow(id: number, attemptCount: number): Promise<OrchestratorWorkflow | null> {
    const [row] = await db.update(orchestratorWorkflows)
      .set({ status: "running", startedAt: new Date(), attemptCount } as any)
      .where(and(
        eq(orchestratorWorkflows.id, id),
        or(
          eq(orchestratorWorkflows.status, "queued"),
          eq(orchestratorWorkflows.status, "approved"),
          eq(orchestratorWorkflows.status, "retrying"),
        ),
      ))
      .returning();
    return row ?? null;
  }

  async listOrchestratorWorkflows(status?: string, limit = 50): Promise<OrchestratorWorkflow[]> {
    const q = db.select().from(orchestratorWorkflows).orderBy(desc(orchestratorWorkflows.createdAt)).limit(limit);
    if (status) return q.where(eq(orchestratorWorkflows.status, status));
    return q;
  }

  async listQueuedOrchestratorWorkflows(limit = 10): Promise<OrchestratorWorkflow[]> {
    return db.select().from(orchestratorWorkflows)
      .where(eq(orchestratorWorkflows.status, "queued"))
      .orderBy(desc(orchestratorWorkflows.priority), asc(orchestratorWorkflows.createdAt))
      .limit(limit);
  }

  async findRecentCompletedWorkflow(workflowKey: string, withinMinutes: number): Promise<OrchestratorWorkflow | null> {
    const since = new Date(Date.now() - withinMinutes * 60_000);
    const [row] = await db.select().from(orchestratorWorkflows)
      .where(and(
        eq(orchestratorWorkflows.workflowKey, workflowKey),
        gte(orchestratorWorkflows.completedAt, since),
      ))
      .orderBy(desc(orchestratorWorkflows.completedAt))
      .limit(1);
    return row ?? null;
  }

  async createOrchestratorAgentRun(input: InsertOrchestratorAgentRun): Promise<OrchestratorAgentRun> {
    const [row] = await db.insert(orchestratorAgentRuns).values(input as any).returning();
    return row;
  }

  async listOrchestratorAgentRuns(workflowId: number): Promise<OrchestratorAgentRun[]> {
    return db.select().from(orchestratorAgentRuns)
      .where(eq(orchestratorAgentRuns.workflowId, workflowId))
      .orderBy(asc(orchestratorAgentRuns.createdAt));
  }

  async getOrchestratorStats(): Promise<{ queued: number; running: number; pendingApproval: number; succeeded24h: number; failed24h: number; blocked24h: number }> {
    const since = new Date(Date.now() - 24 * 3600_000);
    const rows = await db.execute(sql`
      SELECT
        COUNT(*) FILTER (WHERE status = 'queued')::int AS queued,
        COUNT(*) FILTER (WHERE status = 'running')::int AS running,
        COUNT(*) FILTER (WHERE status = 'pending_founder_approval')::int AS pending_approval,
        COUNT(*) FILTER (WHERE status = 'succeeded' AND completed_at >= ${since})::int AS succeeded24h,
        COUNT(*) FILTER (WHERE status = 'failed' AND completed_at >= ${since})::int AS failed24h,
        COUNT(*) FILTER (WHERE status = 'blocked' AND completed_at >= ${since})::int AS blocked24h
      FROM orchestrator_workflows
    `);
    const r: any = (rows as any).rows?.[0] ?? (rows as any)[0] ?? {};
    return {
      queued: Number(r.queued) || 0,
      running: Number(r.running) || 0,
      pendingApproval: Number(r.pending_approval) || 0,
      succeeded24h: Number(r.succeeded24h) || 0,
      failed24h: Number(r.failed24h) || 0,
      blocked24h: Number(r.blocked24h) || 0,
    };
  }

  // ── Phase 61 — Neural Command Grid ─────────────────────────────────────────

  async createNeuralSignal(input: InsertNeuralSignal): Promise<NeuralSignal | null> {
    try {
      const [row] = await db.insert(neuralSignals).values(input as any)
        .onConflictDoNothing().returning();
      return row ?? null;
    } catch (e: any) {
      console.warn("[storage] createNeuralSignal failed:", e?.message);
      return null;
    }
  }
  async listNeuralSignals(opts: { severity?: string; status?: string; limit?: number } = {}): Promise<NeuralSignal[]> {
    const conds: any[] = [];
    if (opts.severity) conds.push(eq(neuralSignals.severity, opts.severity));
    if (opts.status) conds.push(eq(neuralSignals.status, opts.status));
    const q = db.select().from(neuralSignals).orderBy(desc(neuralSignals.createdAt)).limit(opts.limit ?? 100);
    return conds.length ? q.where(and(...conds)) : q;
  }
  async updateNeuralSignalStatus(id: number, status: string): Promise<void> {
    await db.update(neuralSignals).set({ status }).where(eq(neuralSignals.id, id));
  }
  async createCommandBusEvent(input: InsertCommandBusEvent): Promise<CommandBusEvent> {
    const [row] = await db.insert(commandBusEvents).values(input as any).returning();
    return row;
  }
  async listCommandBusEvents(limit = 50): Promise<CommandBusEvent[]> {
    return db.select().from(commandBusEvents).orderBy(desc(commandBusEvents.createdAt)).limit(limit);
  }
  async createCognitiveStateSnapshot(input: InsertCognitiveStateSnapshot): Promise<CognitiveStateSnapshot> {
    const [row] = await db.insert(cognitiveStateSnapshots).values(input as any).returning();
    return row;
  }
  async getLatestCognitiveStateSnapshot(): Promise<CognitiveStateSnapshot | null> {
    const [row] = await db.select().from(cognitiveStateSnapshots).orderBy(desc(cognitiveStateSnapshots.createdAt)).limit(1);
    return row ?? null;
  }
  async createExecutiveEscalation(input: InsertExecutiveEscalation): Promise<ExecutiveEscalation | null> {
    try {
      const [row] = await db.insert(executiveEscalations).values(input as any)
        .onConflictDoNothing().returning();
      return row ?? null;
    } catch (e: any) {
      console.warn("[storage] createExecutiveEscalation failed:", e?.message);
      return null;
    }
  }
  async listExecutiveEscalations(status?: string, limit = 50): Promise<ExecutiveEscalation[]> {
    const q = db.select().from(executiveEscalations).orderBy(desc(executiveEscalations.createdAt)).limit(limit);
    return status ? q.where(eq(executiveEscalations.status, status)) : q;
  }
  async resolveExecutiveEscalation(id: number, by: string): Promise<ExecutiveEscalation> {
    const [row] = await db.update(executiveEscalations)
      .set({ status: "resolved", resolvedAt: new Date(), resolvedBy: by })
      .where(eq(executiveEscalations.id, id)).returning();
    if (!row) throw new Error("Escalation not found");
    return row;
  }
  async createGlobalHealthScore(input: InsertGlobalHealthScore): Promise<GlobalHealthScore> {
    const [row] = await db.insert(globalHealthScores).values(input as any).returning();
    return row;
  }
  async listLatestGlobalHealthScores(): Promise<GlobalHealthScore[]> {
    const rows = await db.execute(sql`
      SELECT DISTINCT ON (category) id, category, score, trend, explanation, metadata, created_at
      FROM global_health_scores
      ORDER BY category, created_at DESC
    `);
    const list: any[] = (rows as any).rows ?? (rows as any);
    return list.map((r: any) => ({
      id: r.id, category: r.category, score: r.score, trend: r.trend,
      explanation: r.explanation, metadata: r.metadata, createdAt: r.created_at,
    })) as GlobalHealthScore[];
  }
  async createInsightStreamEntry(input: InsertInsightStreamEntry): Promise<InsightStreamEntry> {
    const [row] = await db.insert(insightStreamEntries).values(input as any).returning();
    return row;
  }
  async listInsightStreamEntries(limit = 50): Promise<InsightStreamEntry[]> {
    return db.select().from(insightStreamEntries).orderBy(desc(insightStreamEntries.createdAt)).limit(limit);
  }
  async createWorkflowDependency(input: InsertWorkflowDependency): Promise<WorkflowDependency | null> {
    try {
      const [row] = await db.insert(workflowDependencies).values(input as any).onConflictDoNothing().returning();
      return row ?? null;
    } catch { return null; }
  }
  async listWorkflowDependencies(): Promise<WorkflowDependency[]> {
    return db.select().from(workflowDependencies).orderBy(desc(workflowDependencies.createdAt));
  }

  // ── Phase 62 — Autonomous Execution Mesh ───────────────────────────────────

  async upsertMeshAgent(input: InsertMeshAgent): Promise<MeshAgent> {
    const [row] = await db.insert(meshAgents).values(input as any)
      .onConflictDoUpdate({
        target: meshAgents.agentKey,
        set: {
          displayName: input.displayName,
          specialization: input.specialization,
          provider: input.provider,
          maxConcurrency: input.maxConcurrency,
          cooldownSeconds: input.cooldownSeconds,
          capabilities: input.capabilities as any,
          metadata: (input.metadata ?? {}) as any,
        },
      }).returning();
    return row;
  }
  async listMeshAgents(status?: string): Promise<MeshAgent[]> {
    const q = db.select().from(meshAgents).orderBy(asc(meshAgents.agentKey));
    return status ? q.where(eq(meshAgents.status, status)) : q;
  }
  async getMeshAgentByKey(agentKey: string): Promise<MeshAgent | null> {
    const [row] = await db.select().from(meshAgents).where(eq(meshAgents.agentKey, agentKey)).limit(1);
    return row ?? null;
  }
  async heartbeatMeshAgent(agentKey: string, status?: string): Promise<void> {
    const patch: any = { lastHeartbeatAt: new Date() };
    if (status) patch.status = status;
    await db.update(meshAgents).set(patch).where(eq(meshAgents.agentKey, agentKey));
  }
  async recordMeshAgentRun(agentKey: string, success: boolean, latencyMs: number): Promise<void> {
    const agent = await this.getMeshAgentByKey(agentKey);
    if (!agent) return;
    const total = agent.totalRuns + 1;
    const succ = agent.successfulRuns + (success ? 1 : 0);
    const fail = agent.failedRuns + (success ? 0 : 1);
    const avg = Math.round(((agent.averageLatencyMs * agent.totalRuns) + latencyMs) / Math.max(1, total));
    await db.update(meshAgents)
      .set({ totalRuns: total, successfulRuns: succ, failedRuns: fail, averageLatencyMs: avg, lastBusyAt: new Date(), status: "idle" })
      .where(eq(meshAgents.agentKey, agentKey));
  }
  async createMeshMission(input: InsertMeshMission): Promise<MeshMission> {
    const [row] = await db.insert(meshMissions).values(input as any).returning();
    return row;
  }
  async listMeshMissions(status?: string, limit = 50): Promise<MeshMission[]> {
    const q = db.select().from(meshMissions).orderBy(desc(meshMissions.createdAt)).limit(limit);
    return status ? q.where(eq(meshMissions.status, status)) : q;
  }
  async getMeshMission(id: number): Promise<MeshMission | null> {
    const [row] = await db.select().from(meshMissions).where(eq(meshMissions.id, id)).limit(1);
    return row ?? null;
  }
  async updateMeshMission(id: number, patch: Partial<MeshMission>): Promise<MeshMission> {
    const [row] = await db.update(meshMissions).set(patch as any).where(eq(meshMissions.id, id)).returning();
    if (!row) throw new Error("Mission not found");
    return row;
  }
  /** Atomic claim: queued|assigned → running. Returns null if already claimed. */
  async claimMeshMission(id: number): Promise<MeshMission | null> {
    const [row] = await db.update(meshMissions)
      .set({ status: "running", startedAt: new Date() } as any)
      .where(and(eq(meshMissions.id, id), or(eq(meshMissions.status, "queued"), eq(meshMissions.status, "assigned"), eq(meshMissions.status, "retrying"))))
      .returning();
    return row ?? null;
  }
  async createMeshTask(input: InsertMeshTask): Promise<MeshTask> {
    const [row] = await db.insert(meshTasks).values(input as any).returning();
    return row;
  }
  async listMeshTasks(missionId?: number, limit = 200): Promise<MeshTask[]> {
    const q = db.select().from(meshTasks).orderBy(asc(meshTasks.executionOrder)).limit(limit);
    return missionId ? q.where(eq(meshTasks.missionId, missionId)) : q;
  }
  async updateMeshTask(id: number, patch: Partial<MeshTask>): Promise<MeshTask> {
    const [row] = await db.update(meshTasks).set(patch as any).where(eq(meshTasks.id, id)).returning();
    if (!row) throw new Error("Task not found");
    return row;
  }
  async createMeshCommunication(input: InsertMeshCommunication): Promise<MeshCommunication> {
    const [row] = await db.insert(meshCommunications).values(input as any).returning();
    return row;
  }
  async listMeshCommunications(limit = 50): Promise<MeshCommunication[]> {
    return db.select().from(meshCommunications).orderBy(desc(meshCommunications.createdAt)).limit(limit);
  }
  async enqueueMeshMission(input: InsertMeshQueueItem): Promise<MeshQueueItem | null> {
    try {
      const [row] = await db.insert(meshQueue).values(input as any).onConflictDoNothing().returning();
      return row ?? null;
    } catch (e: any) {
      console.warn("[storage] enqueueMeshMission failed:", e?.message);
      return null;
    }
  }
  /**
   * Atomic queue lock. Returns the next available queue entry (queued, or
   * a locked entry whose lock has expired) and atomically marks it as
   * locked by `workerId`. Concurrent workers cannot grab the same row.
   */
  async lockMeshQueueItem(workerId: string, ttlMs: number): Promise<MeshQueueItem | null> {
    const expiresAt = new Date(Date.now() + ttlMs);
    const result: any = await db.execute(sql`
      UPDATE mesh_queue SET status = 'locked', locked_by = ${workerId}, lock_expires_at = ${expiresAt}
      WHERE id = (
        SELECT id FROM mesh_queue
        WHERE (status = 'queued' AND scheduled_for <= NOW())
           OR (status = 'locked' AND lock_expires_at < NOW())
        ORDER BY priority DESC, scheduled_for ASC
        LIMIT 1 FOR UPDATE SKIP LOCKED
      )
      RETURNING id, queue_name, mission_id, priority, scheduled_for, locked_by, lock_expires_at, status, created_at
    `);
    const rows = result?.rows ?? result ?? [];
    const list: any[] = Array.isArray(rows) ? rows : [];
    const r = list[0];
    if (!r) return null;
    return {
      id: r.id, queueName: r.queue_name, missionId: r.mission_id, priority: r.priority,
      scheduledFor: r.scheduled_for, lockedBy: r.locked_by, lockExpiresAt: r.lock_expires_at,
      status: r.status, createdAt: r.created_at,
    } as MeshQueueItem;
  }
  async releaseMeshQueueItem(id: number, status: string): Promise<void> {
    await db.update(meshQueue).set({ status, lockedBy: null, lockExpiresAt: null } as any).where(eq(meshQueue.id, id));
  }
  async listMeshQueue(status?: string, limit = 50): Promise<MeshQueueItem[]> {
    const q = db.select().from(meshQueue).orderBy(desc(meshQueue.priority), asc(meshQueue.scheduledFor)).limit(limit);
    return status ? q.where(eq(meshQueue.status, status)) : q;
  }
  async createMeshTopologySnapshot(input: InsertMeshTopologySnapshot): Promise<MeshTopologySnapshot> {
    const [row] = await db.insert(meshTopologySnapshots).values(input as any).returning();
    return row;
  }
  async getLatestMeshTopologySnapshot(): Promise<MeshTopologySnapshot | null> {
    const [row] = await db.select().from(meshTopologySnapshots).orderBy(desc(meshTopologySnapshots.createdAt)).limit(1);
    return row ?? null;
  }
  async writeMeshWorkerMemory(input: InsertMeshWorkerMemory): Promise<MeshWorkerMemory> {
    const [row] = await db.insert(meshWorkerMemory).values(input as any)
      .onConflictDoUpdate({
        target: [meshWorkerMemory.agentKey, meshWorkerMemory.memoryScope, meshWorkerMemory.memoryKey],
        set: { memoryValue: input.memoryValue as any, confidence: input.confidence ?? 50, createdAt: new Date() },
      }).returning();
    return row;
  }
  async readMeshWorkerMemory(agentKey: string, memoryScope?: string): Promise<MeshWorkerMemory[]> {
    const conds = [eq(meshWorkerMemory.agentKey, agentKey)];
    if (memoryScope) conds.push(eq(meshWorkerMemory.memoryScope, memoryScope));
    return db.select().from(meshWorkerMemory).where(and(...conds)).orderBy(desc(meshWorkerMemory.createdAt)).limit(100);
  }
  async createMeshAuditLog(input: InsertMeshAuditLog): Promise<MeshAuditLog> {
    const [row] = await db.insert(meshAuditLogs).values(input as any).returning();
    return row;
  }
  async listMeshAuditLogs(missionId?: number, limit = 100): Promise<MeshAuditLog[]> {
    const q = db.select().from(meshAuditLogs).orderBy(desc(meshAuditLogs.createdAt)).limit(limit);
    return missionId ? q.where(eq(meshAuditLogs.missionId, missionId)) : q;
  }
  async getMeshStats(): Promise<{ idleAgents: number; busyAgents: number; queuedMissions: number; runningMissions: number; failedMissions24h: number; completedMissions24h: number }> {
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const result: any = await db.execute(sql`
      SELECT
        (SELECT COUNT(*) FROM mesh_agents WHERE status = 'idle') AS idle_agents,
        (SELECT COUNT(*) FROM mesh_agents WHERE status = 'busy') AS busy_agents,
        (SELECT COUNT(*) FROM mesh_missions WHERE status = 'queued') AS queued_missions,
        (SELECT COUNT(*) FROM mesh_missions WHERE status = 'running') AS running_missions,
        (SELECT COUNT(*) FROM mesh_missions WHERE status = 'failed' AND created_at >= ${since}) AS failed_24h,
        (SELECT COUNT(*) FROM mesh_missions WHERE status = 'completed' AND created_at >= ${since}) AS completed_24h
    `);
    const rows = result?.rows ?? result ?? [];
    const row = Array.isArray(rows) ? rows[0] : rows;
    if (!row) return { idleAgents: 0, busyAgents: 0, queuedMissions: 0, runningMissions: 0, failedMissions24h: 0, completedMissions24h: 0 };
    return {
      idleAgents: Number(row.idle_agents) || 0,
      busyAgents: Number(row.busy_agents) || 0,
      queuedMissions: Number(row.queued_missions) || 0,
      runningMissions: Number(row.running_missions) || 0,
      failedMissions24h: Number(row.failed_24h) || 0,
      completedMissions24h: Number(row.completed_24h) || 0,
    };
  }

  async getExperimentVariantStats(experimentId: number): Promise<Array<{ variantKey: string; assignments: number; conversions: number; revenueCents: number }>> {
    const assignRows = await db.execute(sql`
      SELECT variant_key AS "variantKey", COUNT(*)::int AS "assignments"
      FROM experiment_assignments
      WHERE experiment_id = ${experimentId}
      GROUP BY variant_key
    `);
    const eventRows = await db.execute(sql`
      SELECT variant_key AS "variantKey",
             COUNT(DISTINCT subject_key)::int AS "conversions",
             COALESCE(SUM(value), 0)::int AS "revenueCents"
      FROM experiment_events
      WHERE experiment_id = ${experimentId} AND event_type = 'conversion'
      GROUP BY variant_key
    `);
    const map = new Map<string, { variantKey: string; assignments: number; conversions: number; revenueCents: number }>();
    const assignArr: any[] = (assignRows as any)?.rows ?? (Array.isArray(assignRows) ? (assignRows as any) : []);
    const eventArr: any[] = (eventRows as any)?.rows ?? (Array.isArray(eventRows) ? (eventRows as any) : []);
    for (const r of assignArr) {
      map.set(r.variantKey, { variantKey: r.variantKey, assignments: Number(r.assignments) || 0, conversions: 0, revenueCents: 0 });
    }
    for (const r of eventArr) {
      const cur = map.get(r.variantKey) ?? { variantKey: r.variantKey, assignments: 0, conversions: 0, revenueCents: 0 };
      cur.conversions = Number(r.conversions) || 0;
      cur.revenueCents = Number(r.revenueCents) || 0;
      map.set(r.variantKey, cur);
    }
    return Array.from(map.values());
  }

  // ── Phase 49 — Revenue Recovery ─────────────────────────────────────────────

  async getRevenueRecoveryActions(limit = 100): Promise<RevenueRecoveryAction[]> {
    return db.select().from(revenueRecoveryActions)
      .orderBy(desc(revenueRecoveryActions.priorityScore), desc(revenueRecoveryActions.createdAt))
      .limit(limit);
  }

  async createRevenueRecoveryAction(input: InsertRevenueRecoveryAction): Promise<RevenueRecoveryAction> {
    const [row] = await db.insert(revenueRecoveryActions).values(input).returning();
    return row;
  }

  async updateRevenueRecoveryAction(id: number, patch: UpdateRevenueRecoveryAction): Promise<RevenueRecoveryAction | undefined> {
    const [row] = await db.update(revenueRecoveryActions)
      .set({ ...patch, updatedAt: new Date() })
      .where(eq(revenueRecoveryActions.id, id))
      .returning();
    return row;
  }

  async listAcceptedButUnpaidSessions(): Promise<any[]> {
    return db.select({
        sessionId: chatConversations.sessionId,
        leadEmail: chatConversations.leadEmail,
        leadName: chatConversations.leadName,
        leadScore: chatConversations.leadScore,
        productName: orders.productName,
        orderId: orders.id,
        orderStatus: orders.status,
        recoveryStatus: orders.recoveryStatus,
        createdAt: orders.createdAt,
      })
      .from(chatConversations)
      .leftJoin(orders, eq(orders.sessionId, chatConversations.sessionId))
      .where(
        and(
          eq(chatConversations.requiresFollowup, true),
          gte(chatConversations.leadScore, 60),
          or(isNull(orders.id), ne(orders.status, "paid"))
        )
      )
      .orderBy(desc(chatConversations.leadScore), desc(chatConversations.updatedAt));
  }

  async listAbandonedCheckoutOrders(hoursSinceCreated = 1): Promise<any[]> {
    const cutoff = new Date(Date.now() - hoursSinceCreated * 60 * 60 * 1000);
    return db.select().from(orders).where(
      and(
        lte(orders.createdAt, cutoff),
        ne(orders.status, "paid"),
        or(eq(orders.recoveryStatus, "none"), isNull(orders.recoveryStatus))
      )
    ).orderBy(desc(orders.createdAt));
  }

  async listStaleFulfillmentOrders(hoursStale = 24): Promise<any[]> {
    const cutoff = new Date(Date.now() - hoursStale * 60 * 60 * 1000);
    return db.select().from(orders).where(
      and(
        eq(orders.status, "paid"),
        or(eq(orders.fulfillmentStatus, "queued"), eq(orders.fulfillmentStatus, "processing")),
        lte(orders.updatedAt, cutoff)
      )
    ).orderBy(desc(orders.updatedAt));
  }

  // ── Phase 49 — Content Opportunities ────────────────────────────────────────

  async getContentOpportunities(limit = 100): Promise<ContentOpportunity[]> {
    return db.select().from(contentOpportunities)
      .orderBy(desc(contentOpportunities.opportunityScore), desc(contentOpportunities.createdAt))
      .limit(limit);
  }

  async createContentOpportunity(input: InsertContentOpportunity): Promise<ContentOpportunity> {
    const [row] = await db.insert(contentOpportunities).values(input).returning();
    return row;
  }

  async updateContentOpportunity(id: number, patch: UpdateContentOpportunity): Promise<ContentOpportunity | undefined> {
    const [row] = await db.update(contentOpportunities)
      .set({ ...patch, updatedAt: new Date() })
      .where(eq(contentOpportunities.id, id))
      .returning();
    return row;
  }

  // ── Phase 49 — Executive Digests ─────────────────────────────────────────────

  async getLatestDigestByType(reportType: string): Promise<any | undefined> {
    const [row] = await db.select().from(digestReports)
      .where(eq(digestReports.reportType, reportType))
      .orderBy(desc(digestReports.generatedAt))
      .limit(1);
    return row;
  }

  async createDigestReportTyped(input: any): Promise<any> {
    const [row] = await db.insert(digestReports).values(input).returning();
    return row;
  }

  // ── Phase 49 — Autonomous Alerts ─────────────────────────────────────────────

  async getAutonomousAlerts(limit = 100): Promise<AutonomousAlert[]> {
    return db.select().from(autonomousAlerts)
      .orderBy(
        sql`CASE ${autonomousAlerts.severity}
          WHEN 'critical' THEN 1
          WHEN 'high' THEN 2
          WHEN 'medium' THEN 3
          ELSE 4 END`,
        desc(autonomousAlerts.createdAt)
      )
      .limit(limit);
  }

  async createAutonomousAlert(input: InsertAutonomousAlert): Promise<AutonomousAlert> {
    const [row] = await db.insert(autonomousAlerts).values(input).returning();
    return row;
  }

  async updateAutonomousAlert(id: number, patch: UpdateAutonomousAlert): Promise<AutonomousAlert | undefined> {
    const [row] = await db.update(autonomousAlerts)
      .set(patch)
      .where(eq(autonomousAlerts.id, id))
      .returning();
    return row;
  }

  // ─── Phase 50: Growth Optimization ──────────────────────────────────────────

  async getGrowthExperiments(limit = 100): Promise<GrowthExperiment[]> {
    return db.select().from(growthExperiments)
      .orderBy(desc(growthExperiments.expectedImpactScore), desc(growthExperiments.createdAt))
      .limit(limit);
  }

  async createGrowthExperiment(input: InsertGrowthExperiment): Promise<GrowthExperiment> {
    const [row] = await db.insert(growthExperiments).values(input).returning();
    return row;
  }

  async updateGrowthExperiment(id: number, patch: UpdateGrowthExperiment): Promise<GrowthExperiment | undefined> {
    const [row] = await db.update(growthExperiments)
      .set(patch)
      .where(eq(growthExperiments.id, id))
      .returning();
    return row;
  }

  async getLatestSourcePerformance(limit = 100): Promise<SourcePerformanceSnapshot[]> {
    return db.select().from(sourcePerformanceSnapshots)
      .orderBy(desc(sourcePerformanceSnapshots.snapshotDate), desc(sourcePerformanceSnapshots.qualityScore))
      .limit(limit);
  }

  async createSourcePerformanceSnapshot(input: InsertSourcePerformanceSnapshot): Promise<SourcePerformanceSnapshot> {
    const [row] = await db.insert(sourcePerformanceSnapshots).values(input).returning();
    return row;
  }

  async getLatestFunnelLeaks(limit = 50): Promise<FunnelLeakReport[]> {
    return db.select().from(funnelLeakReports)
      .orderBy(desc(funnelLeakReports.createdAt), desc(funnelLeakReports.severityScore))
      .limit(limit);
  }

  async createFunnelLeakReport(input: InsertFunnelLeakReport): Promise<FunnelLeakReport> {
    const [row] = await db.insert(funnelLeakReports).values(input).returning();
    return row;
  }

  async getLatestOfferPerformance(limit = 100): Promise<OfferPerformanceSnapshot[]> {
    return db.select().from(offerPerformanceSnapshots)
      .orderBy(desc(offerPerformanceSnapshots.snapshotDate), desc(offerPerformanceSnapshots.performanceScore))
      .limit(limit);
  }

  async createOfferPerformanceSnapshot(input: InsertOfferPerformanceSnapshot): Promise<OfferPerformanceSnapshot> {
    const [row] = await db.insert(offerPerformanceSnapshots).values(input).returning();
    return row;
  }

  async getSourcePerformanceCandidates(periodDays = 14): Promise<any[]> {
    const start = new Date(Date.now() - periodDays * 24 * 60 * 60 * 1000);
    const result: any = await db.execute(sql`
      with pv as (
        select coalesce(page, 'unknown') as source_name,
          count(*)::int as visits
        from page_views where created_at >= ${start} group by 1
      ),
      chats as (
        select
          coalesce(intent, 'unknown') as source_name,
          count(*)::int as chat_leads,
          count(*) filter (where lead_score >= 60)::int as qualified_leads
        from chat_conversations where created_at >= ${start} group by 1
      ),
      b as (
        select 'bookings' as source_name, count(*)::int as bookings
        from bookings where created_at >= ${start}
      ),
      o as (
        select 'orders' as source_name,
          count(*) filter (where status = 'paid')::int as paid_orders,
          coalesce(sum(case when status = 'paid' then amount_paid else 0 end), 0)::int as revenue,
          coalesce(avg(case when status = 'paid' then amount_paid end), 0)::int as avg_order_value
        from orders where created_at >= ${start}
      )
      select
        pv.source_name,
        pv.visits,
        coalesce(chats.chat_leads, 0) as chat_leads,
        coalesce(chats.qualified_leads, 0) as qualified_leads,
        (select bookings from b limit 1) as bookings,
        (select paid_orders from o limit 1) as paid_orders,
        (select revenue from o limit 1) as revenue,
        (select avg_order_value from o limit 1) as avg_order_value
      from pv
      left join chats on chats.source_name = pv.source_name
      order by pv.visits desc
      limit 20
    `);
    return result.rows ?? result;
  }

  async getOfferPerformanceCandidates(periodDays = 30): Promise<any[]> {
    const start = new Date(Date.now() - periodDays * 24 * 60 * 60 * 1000);
    const result: any = await db.execute(sql`
      select
        coalesce(recommended_offer, accepted_offer_slug, 'unknown') as offer_slug,
        intent,
        null::text as source_name,
        count(*) filter (where recommended_offer is not null)::int as recommended_count,
        count(*) filter (where recommended_offer_accepted = true)::int as accepted_count,
        0::int as paid_count,
        0::int as avg_order_value
      from chat_conversations
      where created_at >= ${start}
        and coalesce(recommended_offer, accepted_offer_slug) is not null
      group by 1,2,3
      order by recommended_count desc
      limit 30
    `);
    return result.rows ?? result;
  }

  async getFunnelLeakCandidates(periodDays = 14): Promise<any> {
    const start = new Date(Date.now() - periodDays * 24 * 60 * 60 * 1000);
    const [visitsRow] = await db.select({ c: count() }).from(pageViews).where(gte(pageViews.createdAt, start));
    const [chatsRow] = await db.select({ c: count() }).from(chatConversations).where(gte(chatConversations.createdAt, start));
    const [qualifiedRow] = await db.select({ c: count() }).from(chatConversations)
      .where(and(gte(chatConversations.createdAt, start), gte(chatConversations.leadScore, 60)));
    const [bookedRow] = await db.select({ c: count() }).from(bookings).where(gte(bookings.createdAt, start));
    const [wonRow] = await db.select({ c: count() }).from(orders)
      .where(and(gte(orders.createdAt, start), eq(orders.status, "paid")));
    return {
      visits: Number(visitsRow?.c ?? 0),
      chats: Number(chatsRow?.c ?? 0),
      qualified: Number(qualifiedRow?.c ?? 0),
      booked: Number(bookedRow?.c ?? 0),
      won: Number(wonRow?.c ?? 0),
      periodStart: start,
      periodEnd: new Date(),
    };
  }
  // ── Phase 51: Autonomous Execution ──────────────────────────────────────────

  async getExecutionPolicies(): Promise<ExecutionPolicy[]> {
    return db.select().from(executionPolicies).orderBy(executionPolicies.area);
  }

  async upsertExecutionPolicy(input: InsertExecutionPolicy): Promise<ExecutionPolicy> {
    const [row] = await db
      .insert(executionPolicies)
      .values(input)
      .onConflictDoUpdate({
        target: executionPolicies.policyKey,
        set: { ...input, updatedAt: new Date() },
      })
      .returning();
    return row;
  }

  async updateExecutionPolicy(policyKey: string, patch: Partial<InsertExecutionPolicy>): Promise<ExecutionPolicy | undefined> {
    const [row] = await db
      .update(executionPolicies)
      .set({ ...patch, updatedAt: new Date() })
      .where(eq(executionPolicies.policyKey, policyKey))
      .returning();
    return row;
  }

  async getExecutionQueue(limit = 50): Promise<ExecutionQueueItem[]> {
    return db.select().from(executionQueue)
      .orderBy(desc(executionQueue.priorityScore), desc(executionQueue.createdAt))
      .limit(limit);
  }

  async createExecutionQueueItem(input: InsertExecutionQueueItem): Promise<ExecutionQueueItem> {
    const [row] = await db.insert(executionQueue).values(input).returning();
    return row;
  }

  async updateExecutionQueueItem(id: number, patch: Partial<InsertExecutionQueueItem>): Promise<ExecutionQueueItem | undefined> {
    const [row] = await db.update(executionQueue).set(patch).where(eq(executionQueue.id, id)).returning();
    return row;
  }

  async getAppliedChanges(limit = 100): Promise<AppliedChange[]> {
    return db.select().from(appliedChanges)
      .orderBy(desc(appliedChanges.createdAt))
      .limit(limit);
  }

  async createAppliedChange(input: InsertAppliedChange): Promise<AppliedChange> {
    const [row] = await db.insert(appliedChanges).values(input).returning();
    return row;
  }

  async updateAppliedChange(id: number, patch: UpdateAppliedChange): Promise<AppliedChange | undefined> {
    const [row] = await db.update(appliedChanges).set(patch).where(eq(appliedChanges.id, id)).returning();
    return row;
  }

  async getAppliedChangeByKey(changeKey: string): Promise<AppliedChange | undefined> {
    const [row] = await db.select().from(appliedChanges).where(eq(appliedChanges.changeKey, changeKey));
    return row;
  }

  async getRollbackEvents(limit = 50): Promise<RollbackEvent[]> {
    return db.select().from(rollbackEvents).orderBy(desc(rollbackEvents.createdAt)).limit(limit);
  }

  async createRollbackEvent(input: InsertRollbackEvent): Promise<RollbackEvent> {
    const [row] = await db.insert(rollbackEvents).values(input).returning();
    return row;
  }

  async getApprovedExperimentsReadyForExecution(): Promise<GrowthExperiment[]> {
    return db.select().from(growthExperiments)
      .where(eq(growthExperiments.status, "approved"))
      .orderBy(desc(growthExperiments.expectedImpactScore))
      .limit(10);
  }

  async getSafeOverrideCandidates(): Promise<any[]> {
    const rows = await db.select().from(offerPerformanceSnapshots)
      .orderBy(desc(offerPerformanceSnapshots.performanceScore))
      .limit(10);
    return rows.filter((r) => r.performanceScore >= 70);
  }

  async getSafeCtaCandidates(): Promise<any[]> {
    const leaks = await db.select().from(funnelLeakReports)
      .orderBy(desc(funnelLeakReports.severityScore))
      .limit(5);
    return leaks.map((l) => ({
      stage: l.leakStage,
      severityScore: l.severityScore,
      dropoffRate: l.dropoffRate,
      recommendedFix: l.recommendedFix,
    }));
  }

  async getLinksPriorityCandidates(): Promise<any[]> {
    const clicks = await db.select().from(clickEvents)
      .orderBy(desc(clickEvents.createdAt))
      .limit(200);
    const byProduct: Record<string, number> = {};
    for (const c of clicks) {
      byProduct[c.product] = (byProduct[c.product] ?? 0) + 1;
    }
    return Object.entries(byProduct)
      .map(([product, count]) => ({ product, count }))
      .sort((a, b) => b.count - a.count);
  }

  async getChangeImpactMetrics(changeKey: string): Promise<any> {
    const change = await this.getAppliedChangeByKey(changeKey);
    if (!change) return null;
    const since = change.appliedAt ?? change.createdAt;
    const [leadsAfter] = await db.select({ c: count() }).from(chatConversations)
      .where(gte(chatConversations.createdAt, since));
    const [ordersAfter] = await db.select({ c: count() }).from(orders)
      .where(and(gte(orders.createdAt, since), eq(orders.status, "paid")));
    const rollbacks = await db.select().from(rollbackEvents)
      .where(eq(rollbackEvents.appliedChangeId, change.id));
    return {
      changeKey,
      appliedAt: since,
      leadsAfter: Number(leadsAfter?.c ?? 0),
      ordersAfter: Number(ordersAfter?.c ?? 0),
      hasRollback: rollbacks.length > 0,
      change,
    };
  }

  // ── Phase 52: Founder Control, Scale & Maturity ──────────────────────────────

  async getUserRoles(): Promise<UserRole[]> {
    return db.select().from(userRoles).orderBy(userRoles.role);
  }

  async upsertUserRole(input: InsertUserRole): Promise<UserRole> {
    const [row] = await db
      .insert(userRoles)
      .values(input)
      .onConflictDoUpdate({ target: userRoles.email, set: { ...input } })
      .returning();
    return row;
  }

  async updateUserRole(id: number, patch: Partial<InsertUserRole>): Promise<UserRole | undefined> {
    const [row] = await db.update(userRoles).set(patch).where(eq(userRoles.id, id)).returning();
    return row;
  }

  async getApprovalRequests(status?: string): Promise<ApprovalRequest[]> {
    const q = db.select().from(approvalRequests).orderBy(desc(approvalRequests.createdAt));
    if (status) {
      return q.where(eq(approvalRequests.status, status)).limit(100);
    }
    return q.limit(100);
  }

  async createApprovalRequest(input: InsertApprovalRequest): Promise<ApprovalRequest> {
    const [row] = await db.insert(approvalRequests).values(input).returning();
    return row;
  }

  async updateApprovalRequest(id: number, patch: Partial<InsertApprovalRequest>): Promise<ApprovalRequest | undefined> {
    const [row] = await db.update(approvalRequests).set(patch).where(eq(approvalRequests.id, id)).returning();
    return row;
  }

  async getAiExplanations(entityType?: string, entityId?: string, limit = 50): Promise<AiExplanation[]> {
    const q = db.select().from(aiExplanations).orderBy(desc(aiExplanations.createdAt));
    if (entityType && entityId) {
      return q.where(and(eq(aiExplanations.entityType, entityType), eq(aiExplanations.entityId, entityId))).limit(limit);
    }
    if (entityType) {
      return q.where(eq(aiExplanations.entityType, entityType)).limit(limit);
    }
    return q.limit(limit);
  }

  async createAiExplanation(input: InsertAiExplanation): Promise<AiExplanation> {
    const [row] = await db.insert(aiExplanations).values(input).returning();
    return row;
  }

  async getSystemHealthSnapshots(limit = 30): Promise<SystemHealthSnapshot[]> {
    return db.select().from(systemHealthSnapshots).orderBy(desc(systemHealthSnapshots.snapshotTime)).limit(limit);
  }

  async createSystemHealthSnapshot(input: InsertSystemHealthSnapshot): Promise<SystemHealthSnapshot> {
    const [row] = await db.insert(systemHealthSnapshots).values(input).returning();
    return row;
  }

  async getLatestHealthSnapshot(): Promise<SystemHealthSnapshot | undefined> {
    const [row] = await db.select().from(systemHealthSnapshots).orderBy(desc(systemHealthSnapshots.snapshotTime)).limit(1);
    return row;
  }

  async getQuarterlyStrategyReports(limit = 10): Promise<QuarterlyStrategyReport[]> {
    return db.select().from(quarterlyStrategyReports).orderBy(desc(quarterlyStrategyReports.createdAt)).limit(limit);
  }

  async createQuarterlyStrategyReport(input: InsertQuarterlyStrategyReport): Promise<QuarterlyStrategyReport> {
    const [row] = await db.insert(quarterlyStrategyReports).values(input).returning();
    return row;
  }

  async getFounderOverview(): Promise<any> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const [changedToday] = await db.select({ c: count() }).from(appliedChanges).where(gte(appliedChanges.createdAt, today));
    const [rolledBackToday] = await db.select({ c: count() }).from(rollbackEvents).where(gte(rollbackEvents.createdAt, today));
    const [pendingApprovals] = await db.select({ c: count() }).from(executionQueue).where(eq(executionQueue.status, "pending"));
    const [pendingRequests] = await db.select({ c: count() }).from(approvalRequests).where(eq(approvalRequests.status, "pending"));
    const latestHealth = await this.getLatestHealthSnapshot();
    const topExperiment = await db.select().from(growthExperiments)
      .where(eq(growthExperiments.status, "won"))
      .orderBy(desc(growthExperiments.expectedImpactScore))
      .limit(1);
    const topSource = await db.select().from(sourcePerformanceSnapshots)
      .orderBy(desc(sourcePerformanceSnapshots.qualityScore))
      .limit(1);
    const topOffer = await db.select().from(offerPerformanceSnapshots)
      .orderBy(desc(offerPerformanceSnapshots.performanceScore))
      .limit(1);
    return {
      changedToday: Number(changedToday?.c ?? 0),
      rolledBackToday: Number(rolledBackToday?.c ?? 0),
      pendingApprovals: Number(pendingApprovals?.c ?? 0) + Number(pendingRequests?.c ?? 0),
      maturityScore: latestHealth?.overallMaturityScore ?? 0,
      topGrowthWin: topExperiment[0] ?? null,
      topSource: topSource[0] ?? null,
      topOffer: topOffer[0] ?? null,
    };
  }

  async getWhatChangedToday(): Promise<any> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const changes = await db.select().from(appliedChanges).where(gte(appliedChanges.createdAt, today)).orderBy(desc(appliedChanges.createdAt));
    const rollbacks = await db.select().from(rollbackEvents).where(gte(rollbackEvents.createdAt, today)).orderBy(desc(rollbackEvents.createdAt));
    const experiments = await db.select().from(growthExperiments).where(gte(growthExperiments.createdAt, today)).orderBy(desc(growthExperiments.createdAt));
    const queued = await db.select().from(executionQueue).where(gte(executionQueue.createdAt, today)).orderBy(desc(executionQueue.createdAt));
    return { changes, rollbacks, experiments, queued };
  }

  async seedDefaultExecutionPolicies(): Promise<void> {
    const defaults: InsertExecutionPolicy[] = [
      { policyKey: "offer_auto_apply", area: "offer", mode: "suggest_only", minConfidence: 75, maxRiskScore: 20, isEnabled: true },
      { policyKey: "cta_auto_apply", area: "cta", mode: "approval_required", minConfidence: 70, maxRiskScore: 25, isEnabled: true },
      { policyKey: "links_auto_apply", area: "links", mode: "auto_apply_safe", minConfidence: 80, maxRiskScore: 15, isEnabled: true },
      { policyKey: "experiment_auto_apply", area: "experiment", mode: "approval_required", minConfidence: 80, maxRiskScore: 20, isEnabled: true },
      { policyKey: "override_auto_apply", area: "override", mode: "suggest_only", minConfidence: 85, maxRiskScore: 10, isEnabled: true },
    ];
    for (const policy of defaults) {
      await this.upsertExecutionPolicy(policy);
    }
  }

  // ─── Phase 64 — Founder Intelligence System ────────────────────────────────
  // Daily time-series for predictive intelligence (last N days).
  async getFounderIntelSeries(days = 30): Promise<Array<{
    date: string; visits: number; leads: number; conversions: number; revenueCents: number;
  }>> {
    const since = new Date();
    since.setUTCHours(0, 0, 0, 0);
    since.setUTCDate(since.getUTCDate() - (days - 1));

    const [visitRows, leadRows, orderRows] = await Promise.all([
      db.select({ d: sql<string>`to_char(${pageViews.createdAt}, 'YYYY-MM-DD')`, c: count() })
        .from(pageViews).where(gte(pageViews.createdAt, since))
        .groupBy(sql`to_char(${pageViews.createdAt}, 'YYYY-MM-DD')`),
      db.select({
        d: sql<string>`to_char(${chatConversations.createdAt}, 'YYYY-MM-DD')`,
        c: count(),
      }).from(chatConversations).where(gte(chatConversations.createdAt, since))
        .groupBy(sql`to_char(${chatConversations.createdAt}, 'YYYY-MM-DD')`),
      db.select({
        d: sql<string>`to_char(${orders.createdAt}, 'YYYY-MM-DD')`,
        rev: sql<number>`coalesce(sum(${orders.amountPaid}), 0)`,
        conv: sql<number>`count(*) FILTER (WHERE ${orders.status} = 'paid')`,
      }).from(orders).where(gte(orders.createdAt, since))
        .groupBy(sql`to_char(${orders.createdAt}, 'YYYY-MM-DD')`),
    ]);

    const visitMap = new Map(visitRows.map((r) => [r.d, Number(r.c)]));
    const leadMap = new Map(leadRows.map((r) => [r.d, Number(r.c)]));
    const revMap = new Map(orderRows.map((r) => [r.d, Number(r.rev)]));
    const orderConvMap = new Map(orderRows.map((r) => [r.d, Number(r.conv)]));

    const out: Array<{ date: string; visits: number; leads: number; conversions: number; revenueCents: number }> = [];
    for (let i = 0; i < days; i++) {
      const d = new Date(since);
      d.setUTCDate(since.getUTCDate() + i);
      const key = d.toISOString().slice(0, 10);
      out.push({
        date: key,
        visits: visitMap.get(key) ?? 0,
        leads: leadMap.get(key) ?? 0,
        // Canonical conversion = paid orders only, to avoid double-counting a
        // won lead and its paid order as two separate conversions.
        conversions: orderConvMap.get(key) ?? 0,
        revenueCents: revMap.get(key) ?? 0,
      });
    }
    return out;
  }

  async createFounderIntelReport(input: InsertFounderIntelReport): Promise<FounderIntelReport> {
    const [row] = await db.insert(founderIntelReports).values(input).returning();
    return row;
  }

  async listFounderIntelReports(periodType?: string, limit = 30): Promise<FounderIntelReport[]> {
    const q = db.select().from(founderIntelReports);
    const rows = periodType
      ? await q.where(eq(founderIntelReports.periodType, periodType)).orderBy(desc(founderIntelReports.createdAt)).limit(limit)
      : await q.orderBy(desc(founderIntelReports.createdAt)).limit(limit);
    return rows;
  }

  async getFounderIntelReport(id: number): Promise<FounderIntelReport | undefined> {
    const [row] = await db.select().from(founderIntelReports).where(eq(founderIntelReports.id, id)).limit(1);
    return row;
  }

  async createFounderDecisionItem(input: InsertFounderDecisionItem): Promise<FounderDecisionItem> {
    const [row] = await db.insert(founderDecisionItems).values(input).returning();
    return row;
  }

  // Atomic regeneration: clears open auto-derived items only (preserving any
  // open items from other sources), then inserts the fresh batch.
  async replaceFounderDecisionItems(items: InsertFounderDecisionItem[]): Promise<FounderDecisionItem[]> {
    return db.transaction(async (tx) => {
      await tx.delete(founderDecisionItems).where(
        and(
          eq(founderDecisionItems.status, "open"),
          inArray(founderDecisionItems.source, ["rules", "forecast", "growth"]),
        ),
      );
      if (items.length === 0) return [];
      return tx.insert(founderDecisionItems).values(items).returning();
    });
  }

  async listFounderDecisionItems(opts: { kind?: string; status?: string; limit?: number } = {}): Promise<FounderDecisionItem[]> {
    const conds: any[] = [];
    if (opts.kind) conds.push(eq(founderDecisionItems.kind, opts.kind));
    if (opts.status) conds.push(eq(founderDecisionItems.status, opts.status));
    const base = db.select().from(founderDecisionItems);
    const filtered = conds.length > 0 ? base.where(and(...conds)) : base;
    return filtered
      .orderBy(desc(founderDecisionItems.priority), desc(founderDecisionItems.createdAt))
      .limit(Math.max(1, Math.min(200, opts.limit ?? 100)));
  }

  async updateFounderDecisionStatus(id: number, status: string): Promise<FounderDecisionItem | undefined> {
    const [row] = await db.update(founderDecisionItems)
      .set({ status })
      .where(eq(founderDecisionItems.id, id))
      .returning();
    return row;
  }

  // ─── Phase 65 — Revenue Intelligence Engine ────────────────────────────────

  // Customer Lifetime Value: aggregate paid orders by customer. Emails are
  // masked here so raw PII never leaves storage. Read-only.
  async getCustomerLtvData(): Promise<{
    totalCustomers: number;
    repeatCustomers: number;
    repeatRate: number;        // % of customers with >1 paid order
    avgLtvCents: number;       // avg total spend per customer
    avgOrdersPerCustomer: number;
    medianLtvCents: number;
    topCustomers: Array<{ label: string; orders: number; totalCents: number; firstOrder: string; lastOrder: string }>;
    cohorts: Array<{ month: string; customers: number; revenueCents: number }>;
  }> {
    const rows = await db
      .select({
        email: orders.customerEmail,
        orderCount: sql<number>`count(*)`,
        totalCents: sql<number>`coalesce(sum(${orders.amountPaid}), 0)`,
        firstOrder: sql<string>`to_char(min(${orders.createdAt}), 'YYYY-MM-DD')`,
        lastOrder: sql<string>`to_char(max(${orders.createdAt}), 'YYYY-MM-DD')`,
        firstMonth: sql<string>`to_char(min(${orders.createdAt}), 'YYYY-MM')`,
      })
      .from(orders)
      .where(eq(orders.status, "paid"))
      .groupBy(orders.customerEmail);

    const customers = rows.map((r) => ({
      email: r.email,
      orders: Number(r.orderCount),
      totalCents: Number(r.totalCents),
      firstOrder: r.firstOrder,
      lastOrder: r.lastOrder,
      firstMonth: r.firstMonth,
    }));

    const totalCustomers = customers.length;
    const repeatCustomers = customers.filter((c) => c.orders > 1).length;
    const totalSpend = customers.reduce((s, c) => s + c.totalCents, 0);
    const totalOrders = customers.reduce((s, c) => s + c.orders, 0);
    const avgLtvCents = totalCustomers ? Math.round(totalSpend / totalCustomers) : 0;
    const avgOrdersPerCustomer = totalCustomers ? Math.round((totalOrders / totalCustomers) * 100) / 100 : 0;
    const repeatRate = totalCustomers ? Math.round((repeatCustomers / totalCustomers) * 1000) / 10 : 0;

    const sortedSpend = [...customers].map((c) => c.totalCents).sort((a, b) => a - b);
    const medianLtvCents = sortedSpend.length
      ? (sortedSpend.length % 2 === 1
          ? sortedSpend[(sortedSpend.length - 1) / 2]
          : Math.round((sortedSpend[sortedSpend.length / 2 - 1] + sortedSpend[sortedSpend.length / 2]) / 2))
      : 0;

    const mask = (email: string): string => {
      const [local, domain] = String(email || "").split("@");
      if (!domain) return "customer";
      const head = local.slice(0, 2);
      return `${head}${"*".repeat(Math.max(1, Math.min(4, local.length - 2)))}@${domain}`;
    };

    const topCustomers = [...customers]
      .sort((a, b) => b.totalCents - a.totalCents)
      .slice(0, 10)
      .map((c) => ({ label: mask(c.email), orders: c.orders, totalCents: c.totalCents, firstOrder: c.firstOrder, lastOrder: c.lastOrder }));

    const cohortMap = new Map<string, { customers: number; revenueCents: number }>();
    for (const c of customers) {
      const key = c.firstMonth || "unknown";
      const entry = cohortMap.get(key) ?? { customers: 0, revenueCents: 0 };
      entry.customers += 1;
      entry.revenueCents += c.totalCents;
      cohortMap.set(key, entry);
    }
    const cohorts = Array.from(cohortMap.entries())
      .map(([month, v]) => ({ month, customers: v.customers, revenueCents: v.revenueCents }))
      .sort((a, b) => a.month.localeCompare(b.month))
      .slice(-12);

    return {
      totalCustomers, repeatCustomers, repeatRate, avgLtvCents,
      avgOrdersPerCustomer, medianLtvCents, topCustomers, cohorts,
    };
  }

  // Booking intelligence: status mix, conversion of bookings → won deals,
  // and recent booking volume. Read-only.
  async getBookingIntelligence(): Promise<{
    total: number;
    byStatus: Array<{ status: string; count: number }>;
    pending: number;
    confirmed: number;
    last30Days: number;
    bookedLeads: number;        // leads currently at 'booked' stage
    wonLeads: number;           // leads that reached 'won'
    bookingToWonRate: number;   // % of booked sessions that became won deals
  }> {
    const since = new Date();
    since.setUTCDate(since.getUTCDate() - 30);

    const [statusRows, totalRow, recentRow, bookedRow, wonFromBookedRow] = await Promise.all([
      db.select({ status: bookings.status, c: count() }).from(bookings).groupBy(bookings.status),
      db.select({ c: count() }).from(bookings),
      db.select({ c: count() }).from(bookings).where(gte(bookings.createdAt, since)),
      db.select({ c: count() }).from(chatConversations).where(eq(chatConversations.pipelineStage, "booked")),
      db.select({ c: count() }).from(chatConversations).where(eq(chatConversations.pipelineStage, "won")),
    ]);

    const byStatus = statusRows.map((r) => ({ status: r.status ?? "unknown", count: Number(r.c) }));
    const total = Number(totalRow[0]?.c ?? 0);
    const pending = byStatus.find((s) => s.status === "pending")?.count ?? 0;
    const confirmed = byStatus.find((s) => s.status === "confirmed")?.count ?? 0;
    const bookedLeads = Number(bookedRow[0]?.c ?? 0);
    const wonLeads = Number(wonFromBookedRow[0]?.c ?? 0);
    // Conversion proxy: won deals relative to (booked + won) lead stages.
    const denom = bookedLeads + wonLeads;
    const bookingToWonRate = denom > 0 ? Math.round((wonLeads / denom) * 1000) / 10 : 0;

    return {
      total, byStatus, pending, confirmed,
      last30Days: Number(recentRow[0]?.c ?? 0),
      bookedLeads, wonLeads, bookingToWonRate,
    };
  }

  async createRevenueIntelReport(input: InsertRevenueIntelReport): Promise<RevenueIntelReport> {
    const [row] = await db.insert(revenueIntelReports).values(input).returning();
    return row;
  }

  async listRevenueIntelReports(periodType?: string, limit = 30): Promise<RevenueIntelReport[]> {
    const q = db.select().from(revenueIntelReports);
    const rows = periodType
      ? await q.where(eq(revenueIntelReports.periodType, periodType)).orderBy(desc(revenueIntelReports.createdAt)).limit(limit)
      : await q.orderBy(desc(revenueIntelReports.createdAt)).limit(limit);
    return rows;
  }

  async getRevenueIntelReport(id: number): Promise<RevenueIntelReport | undefined> {
    const [row] = await db.select().from(revenueIntelReports).where(eq(revenueIntelReports.id, id)).limit(1);
    return row;
  }

  async createRevenueInsight(input: InsertRevenueInsight): Promise<RevenueInsight> {
    const [row] = await db.insert(revenueInsights).values(input).returning();
    return row;
  }

  // Atomic regeneration: clears only open auto-derived insights (rules/forecast),
  // preserving open items from other sources, then inserts the fresh batch.
  async replaceRevenueInsights(items: InsertRevenueInsight[]): Promise<RevenueInsight[]> {
    return db.transaction(async (tx) => {
      await tx.delete(revenueInsights).where(
        and(
          eq(revenueInsights.status, "open"),
          inArray(revenueInsights.source, ["rules", "forecast"]),
        ),
      );
      if (items.length === 0) return [];
      return tx.insert(revenueInsights).values(items).returning();
    });
  }

  async listRevenueInsights(opts: { kind?: string; status?: string; limit?: number } = {}): Promise<RevenueInsight[]> {
    const conds: any[] = [];
    if (opts.kind) conds.push(eq(revenueInsights.kind, opts.kind));
    if (opts.status) conds.push(eq(revenueInsights.status, opts.status));
    const base = db.select().from(revenueInsights);
    const filtered = conds.length > 0 ? base.where(and(...conds)) : base;
    return filtered
      .orderBy(desc(revenueInsights.priority), desc(revenueInsights.createdAt))
      .limit(Math.max(1, Math.min(200, opts.limit ?? 100)));
  }

  async updateRevenueInsightStatus(id: number, status: string): Promise<RevenueInsight | undefined> {
    const [row] = await db.update(revenueInsights)
      .set({ status })
      .where(eq(revenueInsights.id, id))
      .returning();
    return row;
  }

  // ── Phase 66 — Growth Automation Engine ────────────────────────────────────

  // SEO/content discovery data: per-page traffic + published blog inventory.
  async getGrowthSeoData(): Promise<{
    pages: Array<{ page: string; views: number }>;
    totalViews: number;
    blogPosts: Array<{ title: string; slug: string; publishedAt: Date | null }>;
    blogCount: number;
    latestBlogAt: Date | null;
  }> {
    const [views, posts] = await Promise.all([
      this.getPageViews().catch(() => [] as Array<{ createdAt: Date; page: string }>),
      this.getBlogPosts(true).catch(() => [] as BlogPost[]),
    ]);
    const counts = new Map<string, number>();
    for (const v of views) counts.set(v.page, (counts.get(v.page) ?? 0) + 1);
    const pages = Array.from(counts.entries())
      .map(([page, vs]) => ({ page, views: vs }))
      .sort((a, b) => b.views - a.views)
      .slice(0, 25);
    const blogPosts = posts
      .map((p) => ({ title: p.title, slug: p.slug, publishedAt: (p as any).publishedAt ?? p.createdAt ?? null }))
      .slice(0, 50);
    const latestBlogAt = blogPosts.reduce<Date | null>((acc, p) => {
      const d = p.publishedAt ? new Date(p.publishedAt) : null;
      return d && (!acc || d > acc) ? d : acc;
    }, null);
    return { pages, totalViews: views.length, blogPosts, blogCount: posts.length, latestBlogAt };
  }

  // Lead scoring distribution drawn from the dashboard summary + pipeline stages.
  async getLeadScoringData(): Promise<{
    total: number; emailCaptured: number; hot: number; qualified: number;
    bookedThisWeek: number; wonThisMonth: number; topIntent: string | null;
  }> {
    const summary = await this.getDashboardSummary().catch(() => null as any);
    return {
      total: summary?.leads?.total ?? 0,
      emailCaptured: summary?.leads?.emailCaptured ?? 0,
      hot: summary?.leads?.hot ?? 0,
      qualified: summary?.leads?.qualified ?? 0,
      bookedThisWeek: summary?.leads?.bookedThisWeek ?? 0,
      wonThisMonth: summary?.leads?.wonThisMonth ?? 0,
      topIntent: summary?.topIntent ?? null,
    };
  }

  async createGrowthAutoOpportunity(input: InsertGrowthAutoOpportunity): Promise<GrowthAutoOpportunity> {
    const [row] = await db.insert(growthAutoOpportunities).values(input).returning();
    return row;
  }

  // Atomic regeneration: clears only open auto-derived opportunities (rules/forecast),
  // preserving open items from other sources, then inserts the fresh batch.
  async replaceGrowthAutoOpportunities(items: InsertGrowthAutoOpportunity[]): Promise<GrowthAutoOpportunity[]> {
    return db.transaction(async (tx) => {
      await tx.delete(growthAutoOpportunities).where(
        and(
          eq(growthAutoOpportunities.status, "open"),
          inArray(growthAutoOpportunities.source, ["rules", "forecast"]),
        ),
      );
      if (items.length === 0) return [];
      return tx.insert(growthAutoOpportunities).values(items).returning();
    });
  }

  async listGrowthAutoOpportunities(opts: { kind?: string; status?: string; limit?: number } = {}): Promise<GrowthAutoOpportunity[]> {
    const conds: any[] = [];
    if (opts.kind) conds.push(eq(growthAutoOpportunities.kind, opts.kind));
    if (opts.status) conds.push(eq(growthAutoOpportunities.status, opts.status));
    const base = db.select().from(growthAutoOpportunities);
    const filtered = conds.length > 0 ? base.where(and(...conds)) : base;
    return filtered
      .orderBy(desc(growthAutoOpportunities.priority), desc(growthAutoOpportunities.createdAt))
      .limit(Math.max(1, Math.min(200, opts.limit ?? 100)));
  }

  async updateGrowthAutoOpportunityStatus(id: number, status: string): Promise<GrowthAutoOpportunity | undefined> {
    const [row] = await db.update(growthAutoOpportunities)
      .set({ status })
      .where(eq(growthAutoOpportunities.id, id))
      .returning();
    return row;
  }

  async createGrowthAutoCampaign(input: InsertGrowthAutoCampaign): Promise<GrowthAutoCampaign> {
    const [row] = await db.insert(growthAutoCampaigns).values(input).returning();
    return row;
  }

  async listGrowthAutoCampaigns(opts: { status?: string; channel?: string; limit?: number } = {}): Promise<GrowthAutoCampaign[]> {
    const conds: any[] = [];
    if (opts.status) conds.push(eq(growthAutoCampaigns.status, opts.status));
    if (opts.channel) conds.push(eq(growthAutoCampaigns.channel, opts.channel));
    const base = db.select().from(growthAutoCampaigns);
    const filtered = conds.length > 0 ? base.where(and(...conds)) : base;
    return filtered
      .orderBy(desc(growthAutoCampaigns.createdAt))
      .limit(Math.max(1, Math.min(200, opts.limit ?? 50)));
  }

  async getGrowthAutoCampaign(id: number): Promise<GrowthAutoCampaign | undefined> {
    const [row] = await db.select().from(growthAutoCampaigns).where(eq(growthAutoCampaigns.id, id)).limit(1);
    return row;
  }

  async updateGrowthAutoCampaign(id: number, patch: Partial<Pick<GrowthAutoCampaign, "status" | "approvalRequestId" | "resolvedAt">>): Promise<GrowthAutoCampaign | undefined> {
    const [row] = await db.update(growthAutoCampaigns)
      .set(patch)
      .where(eq(growthAutoCampaigns.id, id))
      .returning();
    return row;
  }

  // Atomic guarded transition: only succeeds if the campaign is currently in one
  // of `fromStatuses`. Returns the updated row, or null if the guard did not match
  // (already resolved / concurrent transition). Prevents double-approve races and
  // contradictory terminal states.
  async transitionGrowthAutoCampaign(
    id: number,
    fromStatuses: string[],
    patch: Partial<Pick<GrowthAutoCampaign, "status" | "approvalRequestId" | "resolvedAt">>,
  ): Promise<GrowthAutoCampaign | null> {
    const [row] = await db.update(growthAutoCampaigns)
      .set(patch)
      .where(and(eq(growthAutoCampaigns.id, id), inArray(growthAutoCampaigns.status, fromStatuses)))
      .returning();
    return row ?? null;
  }

  async createGrowthAutoReport(input: InsertGrowthAutoReport): Promise<GrowthAutoReport> {
    const [row] = await db.insert(growthAutoReports).values(input).returning();
    return row;
  }

  async listGrowthAutoReports(periodType?: string, limit = 30): Promise<GrowthAutoReport[]> {
    const q = db.select().from(growthAutoReports);
    const rows = periodType
      ? await q.where(eq(growthAutoReports.periodType, periodType)).orderBy(desc(growthAutoReports.createdAt)).limit(limit)
      : await q.orderBy(desc(growthAutoReports.createdAt)).limit(limit);
    return rows;
  }

  async getGrowthAutoReport(id: number): Promise<GrowthAutoReport | undefined> {
    const [row] = await db.select().from(growthAutoReports).where(eq(growthAutoReports.id, id)).limit(1);
    return row;
  }

  // ── Phase 67 — Cognitive Operating System ──────────────────────────────────

  async getCognitiveDecisions(opts: { kind?: string; status?: string; limit?: number } = {}): Promise<CognitiveDecision[]> {
    const conds: any[] = [];
    if (opts.kind) conds.push(eq(cognitiveDecisions.kind, opts.kind));
    if (opts.status) conds.push(eq(cognitiveDecisions.status, opts.status));
    const base = db.select().from(cognitiveDecisions);
    const filtered = conds.length > 0 ? base.where(and(...conds)) : base;
    return filtered
      .orderBy(desc(cognitiveDecisions.priority), desc(cognitiveDecisions.createdAt))
      .limit(Math.max(1, Math.min(200, opts.limit ?? 100)));
  }

  async createCognitiveDecision(input: InsertCognitiveDecision): Promise<CognitiveDecision> {
    const [row] = await db.insert(cognitiveDecisions).values(input).returning();
    return row;
  }

  // Atomic regeneration: clears open auto-derived decisions only (preserving
  // any open items from other sources), then inserts the fresh batch.
  async replaceCognitiveDecisions(items: InsertCognitiveDecision[]): Promise<CognitiveDecision[]> {
    return db.transaction(async (tx) => {
      await tx.delete(cognitiveDecisions).where(
        and(
          eq(cognitiveDecisions.status, "open"),
          inArray(cognitiveDecisions.source, ["rules", "deepseek"]),
        ),
      );
      if (items.length === 0) return [];
      return tx.insert(cognitiveDecisions).values(items).returning();
    });
  }

  async updateCognitiveDecisionStatus(id: number, status: string): Promise<CognitiveDecision | undefined> {
    const [row] = await db.update(cognitiveDecisions)
      .set({ status })
      .where(eq(cognitiveDecisions.id, id))
      .returning();
    return row;
  }

  async getCognitiveBriefings(periodType?: string, limit = 30): Promise<CognitiveBriefing[]> {
    const q = db.select().from(cognitiveBriefings);
    const rows = periodType
      ? await q.where(eq(cognitiveBriefings.periodType, periodType)).orderBy(desc(cognitiveBriefings.createdAt)).limit(limit)
      : await q.orderBy(desc(cognitiveBriefings.createdAt)).limit(limit);
    return rows;
  }

  async getCognitiveBriefing(id: number): Promise<CognitiveBriefing | undefined> {
    const [row] = await db.select().from(cognitiveBriefings).where(eq(cognitiveBriefings.id, id)).limit(1);
    return row;
  }

  async createCognitiveBriefing(input: InsertCognitiveBriefing): Promise<CognitiveBriefing> {
    const [row] = await db.insert(cognitiveBriefings).values(input).returning();
    return row;
  }

  async getCognitiveConflicts(opts: { status?: string; limit?: number } = {}): Promise<CognitiveConflict[]> {
    const base = db.select().from(cognitiveConflicts);
    const filtered = opts.status ? base.where(eq(cognitiveConflicts.status, opts.status)) : base;
    return filtered
      .orderBy(desc(cognitiveConflicts.severity), desc(cognitiveConflicts.createdAt))
      .limit(Math.max(1, Math.min(200, opts.limit ?? 100)));
  }

  async createCognitiveConflict(input: InsertCognitiveConflict): Promise<CognitiveConflict> {
    const [row] = await db.insert(cognitiveConflicts).values(input).returning();
    return row;
  }

  // Atomic regeneration mirroring replaceCognitiveDecisions.
  async replaceCognitiveConflicts(items: InsertCognitiveConflict[]): Promise<CognitiveConflict[]> {
    return db.transaction(async (tx) => {
      await tx.delete(cognitiveConflicts).where(
        and(
          eq(cognitiveConflicts.status, "open"),
          eq(cognitiveConflicts.source, "rules"),
        ),
      );
      if (items.length === 0) return [];
      return tx.insert(cognitiveConflicts).values(items).returning();
    });
  }

  async updateCognitiveConflictStatus(id: number, status: string): Promise<CognitiveConflict | undefined> {
    const [row] = await db.update(cognitiveConflicts)
      .set({ status })
      .where(eq(cognitiveConflicts.id, id))
      .returning();
    return row;
  }

  // Read-only unification: pulls every OPEN signal from the existing
  // intelligence engines into one normalized list. Never mutates anything.
  async getAllCognitiveSignals(): Promise<CognitiveSignal[]> {
    const [founder, revenue, growth] = await Promise.all([
      db.select().from(founderDecisionItems).where(eq(founderDecisionItems.status, "open"))
        .orderBy(desc(founderDecisionItems.priority), desc(founderDecisionItems.createdAt)).limit(120),
      db.select().from(revenueInsights).where(eq(revenueInsights.status, "open"))
        .orderBy(desc(revenueInsights.priority), desc(revenueInsights.createdAt)).limit(120),
      db.select().from(growthAutoOpportunities).where(eq(growthAutoOpportunities.status, "open"))
        .orderBy(desc(growthAutoOpportunities.priority), desc(growthAutoOpportunities.createdAt)).limit(120),
    ]);

    const signals: CognitiveSignal[] = [];
    for (const r of founder) {
      signals.push({
        system: "founder", kind: r.kind, area: r.area, title: r.title,
        detail: r.detail, priority: r.priority, confidence: r.confidence,
      });
    }
    for (const r of revenue) {
      signals.push({
        system: "revenue", kind: r.kind, area: r.area, title: r.title,
        detail: r.detail, priority: r.priority, confidence: r.confidence,
      });
    }
    for (const r of growth) {
      signals.push({
        system: "growth", kind: r.kind, area: r.area, title: r.title,
        detail: r.detail, priority: r.priority, confidence: r.confidence,
      });
    }
    return signals;
  }
}

export const storage = new DatabaseStorage();
