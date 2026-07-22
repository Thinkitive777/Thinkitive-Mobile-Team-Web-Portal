import type { Article } from '../types'

/**
 * Sample / mock article content. Everything here is static — there is no
 * backend, database, or API. The Topics and Landing pages read from this list,
 * and the Preview page can render any of these articles block-by-block.
 */
export const ARTICLES: Article[] = [
  {
    id: 'swiftui-state-management',
    title: 'Understanding State Management in SwiftUI',
    author: 'Aarav Mehta',
    category: 'SwiftUI',
    date: '2026-07-14',
    readTime: 8,
    description:
      'A practical tour of @State, @Binding, @StateObject, and @ObservedObject — when to reach for each and how data actually flows through a SwiftUI view tree.',
    blocks: [
      {
        id: 'b1',
        type: 'heading2',
        content: 'Why state management matters',
      },
      {
        id: 'b2',
        type: 'paragraph',
        content:
          'SwiftUI is declarative: your view is a function of its state. Get the ownership of that state wrong and you get stale UI, duplicated sources of truth, or views that never update. Getting it right keeps your screens predictable.',
      },
      {
        id: 'b3',
        type: 'heading3',
        content: 'The property wrappers at a glance',
      },
      {
        id: 'b4',
        type: 'bulletList',
        content:
          '@State — local, value-type state owned by a single view\n@Binding — a two-way reference to state owned elsewhere\n@StateObject — the view creates and owns a reference-type model\n@ObservedObject — the view observes a model owned by someone else',
      },
      {
        id: 'b5',
        type: 'quote',
        content:
          'Own your state as high as it needs to live, and no higher. Pushing state up unnecessarily causes needless re-renders.',
      },
      {
        id: 'b6',
        type: 'heading3',
        content: 'A small counter example',
      },
      {
        id: 'b7',
        type: 'code',
        language: 'swift',
        content:
          'struct CounterView: View {\n    @State private var count = 0\n\n    var body: some View {\n        VStack(spacing: 16) {\n            Text("Count: \\(count)")\n                .font(.title2)\n            Button("Increment") {\n                count += 1\n            }\n        }\n    }\n}',
      },
      {
        id: 'b8',
        type: 'paragraph',
        content:
          'Because count is marked @State, SwiftUI stores it outside the struct and re-invokes body whenever it changes. The view struct itself stays cheap and disposable.',
      },
    ],
  },
  {
    id: 'react-native-new-architecture',
    title: 'Migrating to the React Native New Architecture',
    author: 'Priya Sharma',
    category: 'React Native',
    date: '2026-07-09',
    readTime: 11,
    description:
      'Fabric, TurboModules, and the JSI: what actually changes for your app, and a step-by-step checklist for flipping the switch without breaking your release.',
    blocks: [
      {
        id: 'b1',
        type: 'heading2',
        content: 'What the new architecture actually is',
      },
      {
        id: 'b2',
        type: 'paragraph',
        content:
          'The New Architecture replaces the asynchronous bridge with the JavaScript Interface (JSI), a synchronous, C++-backed layer. On top of it sit Fabric (the new rendering system) and TurboModules (lazily-loaded native modules).',
      },
      {
        id: 'b3',
        type: 'heading3',
        content: 'Enablement checklist',
      },
      {
        id: 'b4',
        type: 'numberedList',
        content:
          'Upgrade to a React Native version that ships the new architecture\nAudit third-party libraries for Fabric compatibility\nEnable newArchEnabled in gradle.properties and the Podfile\nRebuild and smoke-test every critical flow\nRoll out behind a staged release',
      },
      {
        id: 'b5',
        type: 'code',
        language: 'bash',
        content:
          '# Android — android/gradle.properties\nnewArchEnabled=true\n\n# iOS — reinstall pods with the flag\ncd ios && RCT_NEW_ARCH_ENABLED=1 pod install',
      },
      {
        id: 'b6',
        type: 'quote',
        content:
          'Migrate a spike branch first. The biggest risk is almost never your own code — it is an unmaintained native dependency.',
      },
    ],
  },
  {
    id: 'clean-architecture-android',
    title: 'Clean Architecture on Android with MVVM',
    author: 'Rohan Gupta',
    category: 'Architecture',
    date: '2026-07-02',
    readTime: 10,
    description:
      'Structuring an Android app into presentation, domain, and data layers — with a pragmatic take on when the extra boundaries pay off and when they get in the way.',
    blocks: [
      {
        id: 'b1',
        type: 'heading2',
        content: 'The three layers',
      },
      {
        id: 'b2',
        type: 'paragraph',
        content:
          'Clean Architecture organizes code by responsibility. The domain layer holds business rules and knows nothing about Android. The data layer implements repositories. The presentation layer (ViewModels + Compose/UI) reacts to state.',
      },
      {
        id: 'b3',
        type: 'code',
        language: 'kotlin',
        content:
          'class ArticlesViewModel(\n    private val getArticles: GetArticlesUseCase,\n) : ViewModel() {\n\n    private val _state = MutableStateFlow(ArticlesState())\n    val state: StateFlow<ArticlesState> = _state.asStateFlow()\n\n    fun load() = viewModelScope.launch {\n        _state.update { it.copy(isLoading = true) }\n        val articles = getArticles()\n        _state.update { it.copy(isLoading = false, articles = articles) }\n    }\n}',
      },
      {
        id: 'b4',
        type: 'heading3',
        content: 'When not to bother',
      },
      {
        id: 'b5',
        type: 'paragraph',
        content:
          'For a two-screen prototype, full layering is overhead. Introduce use cases when business logic starts leaking into ViewModels or gets duplicated across screens.',
      },
    ],
  },
  {
    id: 'ble-core-bluetooth',
    title: 'Reliable BLE Connections with Core Bluetooth',
    author: 'Neha Kapoor',
    category: 'BLE',
    date: '2026-06-25',
    readTime: 13,
    description:
      'Discovering peripherals, handling flaky reconnects, and taming the Core Bluetooth state machine so your wearable integration stops dropping mid-session.',
    blocks: [
      {
        id: 'b1',
        type: 'heading2',
        content: 'The state machine you cannot skip',
      },
      {
        id: 'b2',
        type: 'paragraph',
        content:
          'Core Bluetooth is asynchronous and delegate-driven. Every operation — scanning, connecting, discovering services — completes via a callback. Fighting that model is the number-one source of BLE bugs.',
      },
      {
        id: 'b3',
        type: 'code',
        language: 'swift',
        content:
          'func centralManagerDidUpdateState(_ central: CBCentralManager) {\n    guard central.state == .poweredOn else { return }\n    central.scanForPeripherals(withServices: [heartRateServiceUUID])\n}\n\nfunc centralManager(_ central: CBCentralManager,\n                    didDiscover peripheral: CBPeripheral,\n                    advertisementData: [String: Any],\n                    rssi RSSI: NSNumber) {\n    self.peripheral = peripheral\n    central.connect(peripheral)\n}',
      },
      {
        id: 'b4',
        type: 'heading3',
        content: 'Surviving reconnects',
      },
      {
        id: 'b5',
        type: 'bulletList',
        content:
          'Retain a strong reference to the CBPeripheral or iOS will drop it\nRe-discover services on every reconnect — do not cache handles\nBack off exponentially between retry attempts\nExpose connection state to the UI so users are never left guessing',
      },
    ],
  },
  {
    id: 'fastlane-ci-cd',
    title: 'Automating iOS Releases with Fastlane',
    author: 'Karan Singh',
    category: 'Fastlane',
    date: '2026-06-18',
    readTime: 9,
    description:
      'Building a repeatable lane for signing, testing, and shipping to TestFlight — plus how to keep code-signing from being the thing that breaks every build.',
    blocks: [
      {
        id: 'b1',
        type: 'heading2',
        content: 'One command to ship',
      },
      {
        id: 'b2',
        type: 'paragraph',
        content:
          'A good release lane is boring: run tests, bump the build number, sign, upload. The goal is that anyone on the team can ship without knowing the incantations.',
      },
      {
        id: 'b3',
        type: 'code',
        language: 'ruby',
        content:
          'lane :beta do\n  run_tests(scheme: "App")\n  increment_build_number\n  build_app(scheme: "App", export_method: "app-store")\n  upload_to_testflight(skip_waiting_for_build_processing: true)\nend',
      },
      {
        id: 'b4',
        type: 'quote',
        content:
          'Use match for code signing. Shared, encrypted certificates in a git repo beat "it works on my Mac" every single time.',
      },
    ],
  },
  {
    id: 'healthkit-integration',
    title: 'Reading Health Data Safely with HealthKit',
    author: 'Ananya Iyer',
    category: 'HealthKit',
    date: '2026-06-11',
    readTime: 12,
    description:
      'Requesting the right permissions, querying samples efficiently, and respecting user privacy when your app touches sensitive health information.',
    blocks: [
      {
        id: 'b1',
        type: 'heading2',
        content: 'Permissions first',
      },
      {
        id: 'b2',
        type: 'paragraph',
        content:
          'HealthKit access is granular and one-directional — the system never tells you whether the user denied read access, only that a query returned nothing. Design for the empty state from day one.',
      },
      {
        id: 'b3',
        type: 'code',
        language: 'swift',
        content:
          'let stepType = HKQuantityType(.stepCount)\nhealthStore.requestAuthorization(toShare: [], read: [stepType]) { success, error in\n    guard success else { return }\n    // Query only after authorization resolves\n}',
      },
      {
        id: 'b4',
        type: 'heading3',
        content: 'Privacy expectations',
      },
      {
        id: 'b5',
        type: 'bulletList',
        content:
          'Never log raw health samples\nKeep processing on-device wherever possible\nExplain each permission with a clear usage description string\nProvide an obvious way to revoke and delete data',
      },
    ],
  },
  {
    id: 'unit-testing-viewmodels',
    title: 'Unit Testing ViewModels Without Tears',
    author: 'Vikram Nair',
    category: 'Testing',
    date: '2026-06-04',
    readTime: 7,
    description:
      'Structuring ViewModels so they are trivial to test: injecting dependencies, controlling time, and asserting on emitted state instead of poking at the UI.',
    blocks: [
      {
        id: 'b1',
        type: 'heading2',
        content: 'Test the state, not the pixels',
      },
      {
        id: 'b2',
        type: 'paragraph',
        content:
          'A ViewModel that exposes a stream of immutable state is a joy to test — you feed it inputs and assert on the states it emits. No simulator, no flakiness.',
      },
      {
        id: 'b3',
        type: 'code',
        language: 'kotlin',
        content:
          '@Test\nfun `load emits loading then content`() = runTest {\n    val vm = ArticlesViewModel(FakeGetArticles())\n    vm.load()\n    val state = vm.state.value\n    assertFalse(state.isLoading)\n    assertEquals(3, state.articles.size)\n}',
      },
      {
        id: 'b4',
        type: 'quote',
        content:
          'If a class is hard to test, that is a design signal — usually a hidden dependency you should be injecting.',
      },
    ],
  },
  {
    id: 'rest-api-networking-layer',
    title: 'Designing a Resilient Networking Layer',
    author: 'Sana Ali',
    category: 'API Integration',
    date: '2026-05-28',
    readTime: 10,
    description:
      'A composable approach to API integration: typed endpoints, centralized error handling, retries with backoff, and decoding that fails loudly in debug and gracefully in production.',
    blocks: [
      {
        id: 'b1',
        type: 'heading2',
        content: 'Typed endpoints',
      },
      {
        id: 'b2',
        type: 'paragraph',
        content:
          'Model each endpoint as a value that knows its path, method, and expected response type. Your call site becomes a single, generic send function — everything else is data.',
      },
      {
        id: 'b3',
        type: 'code',
        language: 'swift',
        content:
          'struct Endpoint<Response: Decodable> {\n    let path: String\n    let method: String\n}\n\nfunc send<T>(_ endpoint: Endpoint<T>) async throws -> T {\n    var request = URLRequest(url: base.appendingPathComponent(endpoint.path))\n    request.httpMethod = endpoint.method\n    let (data, _) = try await URLSession.shared.data(for: request)\n    return try JSONDecoder().decode(T.self, from: data)\n}',
      },
      {
        id: 'b4',
        type: 'heading3',
        content: 'Fail loudly where it helps',
      },
      {
        id: 'b5',
        type: 'paragraph',
        content:
          'In debug builds, crash on decoding mismatches so you catch contract drift immediately. In release, degrade gracefully and report the error to your analytics pipeline.',
      },
    ],
  },
]

/** Convenience lookup used by the Preview page for sample rendering. */
export function getArticleById(id: string): Article | undefined {
  return ARTICLES.find((article) => article.id === id)
}
