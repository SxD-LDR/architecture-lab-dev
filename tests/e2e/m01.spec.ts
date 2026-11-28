import { expect, test, type Page } from '@playwright/test'

async function capture(page: Page, name: string, fullPage = true) {
  if (process.env.PLAYWRIGHT_CAPTURE_M01 === '1') {
    await page.screenshot({ path: `artifacts/m01-${name}.png`, fullPage })
  }
}

test('T09 inicial · Home, experiência, laboratório e retorno por teclado', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })

  await page.goto('/')
  await expect(page).toHaveTitle(/Architecture Lab 3D/)
  await expect(page.getByRole('heading', { name: 'Uma nova era da computação', level: 1 })).toBeVisible()
  await page.getByRole('link', { name: 'Iniciar experiência' }).press('Enter')
  await expect(page).toHaveURL(/#experiencia$/)
  await expect(page.getByRole('main')).toBeFocused()
  await expect(page.getByRole('heading', { name: 'Do código ao silício' })).toBeVisible()
  await page.getByRole('link', { name: 'Explorar a CPU' }).press('Enter')
  await expect(page).toHaveURL(/#laboratorio$/)
  await page.getByRole('link', { name: 'Lei de Amdahl', exact: true }).click()
  await expect(page).toHaveURL(/#amdahl$/)
  await expect(page.getByRole('slider', { name: 'Núcleos', exact: true })).toBeVisible()
  await page.getByRole('link', { name: 'Fontes', exact: true }).first().click()
  await expect(page).toHaveURL(/#fontes$/)
  await expect(page.getByRole('heading', { name: 'Fontes', level: 1 })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Ler o artigo oficial' }))
    .toHaveAttribute('href', 'https://doi.org/10.1145/3282307')
  await page.locator('a[href="#inicio"]').first().press('Enter')
  await expect(page.getByRole('heading', { name: 'Uma nova era da computação', level: 1 })).toBeVisible()
  await expect(page.locator('vite-error-overlay')).toHaveCount(0)
  expect(errors).toEqual([])
})

test('RF03 · entradas, resultados e restauração no build de produção', async ({ page }) => {
  await page.goto('/#amdahl')

  const cores = page.getByRole('slider', { name: 'Núcleos', exact: true })
  const fraction = page.getByRole('slider', { name: 'Fração paralelizável', exact: true })
  const speedup = page.getByTestId('speedup')

  await expect(speedup).toHaveText('3,33×')
  await expect(page.getByTestId('relative-time')).toHaveText('30,00%')
  await expect(page.getByTestId('efficiency')).toHaveText('41,67%')
  await cores.press('Home')
  await expect(cores).toHaveValue('1')
  await expect(speedup).toHaveText('1,00×')
  await cores.press('End')
  await expect(cores).toHaveValue('64')
  await expect(speedup).toHaveText('4,71×')
  await capture(page, 'amdahl-64-nucleos')
  await fraction.press('Home')
  await expect(speedup).toHaveText('1,00×')
  await fraction.press('End')
  await expect(speedup).toHaveText('64,00×')

  await page.getByRole('button', { name: 'Restaurar parâmetros' }).click()
  await expect(cores).toHaveValue('8')
  await expect(fraction).toHaveValue('80')
  await expect(speedup).toHaveText('3,33×')
})

test('RF02 · processador desenhado em WebGL e controles alteram o quadro', async ({ page }) => {
  await page.goto('/#laboratorio')

  const scene = page.getByTestId('chip-scene')
  const canvas = scene.locator('canvas')
  await expect(canvas).toBeVisible()
  const webgl2 = await canvas.evaluate((element: HTMLCanvasElement) => Boolean(element.getContext('webgl2')))
  expect(webgl2).toBe(true)

  const original = await canvas.screenshot()
  const bounds = await canvas.boundingBox()
  if (!bounds) throw new Error('O canvas não tem área interativa.')
  const x = bounds.x + bounds.width / 2
  const y = bounds.y + bounds.height / 2
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x + 65, y - 25, { steps: 5 })
  await page.mouse.up()
  await expect.poll(async () => (await canvas.screenshot()).equals(original)).toBe(false)
  await page.getByRole('button', { name: 'Restaurar vista' }).press('Enter')
  await expect.poll(async () => (await canvas.screenshot()).equals(original)).toBe(true)

  await page.getByRole('button', { name: 'Girar à esquerda' }).press('Enter')
  await expect.poll(async () => (await canvas.screenshot()).equals(original)).toBe(false)
  const rotated = await canvas.screenshot()
  await page.getByRole('button', { name: 'Aproximar' }).press('Enter')
  await expect.poll(async () => (await canvas.screenshot()).equals(rotated)).toBe(false)
  await page.getByRole('button', { name: 'Restaurar vista' }).press('Enter')
  await expect.poll(async () => (await canvas.screenshot()).equals(original)).toBe(true)

  const cache = page.getByRole('button', { name: 'Cache', exact: true })
  await expect(cache).toHaveAttribute('aria-pressed', 'false')
  await cache.press('Space')
  await expect(cache).toHaveAttribute('aria-pressed', 'true')
  await expect.poll(async () => (await canvas.screenshot()).equals(original)).toBe(false)
  await capture(page, 'cpu-3d-cache')

  await page.getByRole('button', { name: 'Usar vista 2D' }).click()
  await expect(page.getByTestId('chip-schematic')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Cache', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: 'Usar vista 3D' }).click()
  await expect(canvas).toBeVisible()

  const lostContext = await canvas.evaluate((element: HTMLCanvasElement) => {
    const extension = element.getContext('webgl2')?.getExtension('WEBGL_lose_context')
    extension?.loseContext()
    return Boolean(extension)
  })
  expect(lostContext).toBe(true)
  await expect(page.getByTestId('chip-schematic')).toBeVisible()
  await expect(cache).toHaveAttribute('aria-pressed', 'true')
})

test('T10 parcial · sem WebGL, diagrama e cálculo continuam disponíveis', async ({ page }) => {
  await page.addInitScript(() => {
    const prototype = HTMLCanvasElement.prototype
    prototype.getContext = new Proxy(prototype.getContext, {
      apply(original, canvas: HTMLCanvasElement, args: Parameters<typeof prototype.getContext>) {
        const [type] = args
        if (type.startsWith('webgl') || type === 'experimental-webgl') return null
        return Reflect.apply(original, canvas, args)
      },
    })
  })
  await page.goto('/#laboratorio')
  await expect(page.getByTestId('chip-schematic')).toBeVisible()
  await expect(page.locator('canvas')).toHaveCount(0)
  const drawing = page.getByTestId('chip-schematic').locator('g[transform]').first()
  const original = await drawing.getAttribute('transform')
  if (!original) throw new Error('Faltou a configuração inicial do diagrama.')
  await page.getByRole('button', { name: 'Girar à direita' }).press('Enter')
  await expect(drawing).toHaveAttribute('transform', /rotate\(15\)/)
  await page.getByRole('button', { name: 'Restaurar vista' }).press('Enter')
  await expect(drawing).toHaveAttribute('transform', original)
  const cache = page.getByRole('button', { name: 'Cache', exact: true })
  await cache.press('Space')
  await expect(cache).toBeFocused()
  await expect(cache).toHaveAttribute('aria-pressed', 'true')
  await capture(page, 'cpu-2d-cache')
  await page.getByRole('link', { name: 'Lei de Amdahl', exact: true }).press('Enter')
  await expect(page.getByTestId('speedup')).toHaveText('3,33×')
  await page.getByRole('slider', { name: 'Núcleos', exact: true }).press('Home')
  await expect(page.getByTestId('speedup')).toHaveText('1,00×')
})

test('T10 parcial · movimento reduzido ativa o diagrama inicialmente', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/#laboratorio')
  await expect(page.getByTestId('chip-schematic')).toBeVisible()
  await expect(page.locator('canvas')).toHaveCount(0)
})

test('RNF01 · após build, o fluxo funciona com acesso apenas ao servidor local', async ({ page, baseURL }) => {
  const externalRequests: string[] = []
  if (!baseURL) throw new Error('Configure o endereço do servidor local.')
  const localOrigin = new URL(baseURL).origin
  await page.route('**/*', (route) => {
    if (new URL(route.request().url()).origin === localOrigin) return route.continue()
    externalRequests.push(route.request().url())
    return route.abort()
  })

  await page.goto('/')
  await page.getByRole('link', { name: 'Abrir laboratório' }).click()
  await expect(page.getByTestId('chip-scene').locator('canvas')).toBeVisible()
  await page.getByRole('link', { name: 'Lei de Amdahl', exact: true }).click()
  await expect(page.getByTestId('speedup')).toHaveText('3,33×')
  expect(externalRequests).toEqual([])
})

for (const viewport of [{ width: 1366, height: 768 }, { width: 1920, height: 1080 }, { width: 390, height: 844 }]) {
  test(`T11 parcial · navegação sem rolagem horizontal em ${viewport.width}×${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.goto('/')
    await expect(page.getByRole('heading', { name: 'Uma nova era da computação', level: 1 })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Abrir laboratório' })).toBeVisible()
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width)
    await capture(page, `home-${viewport.width}x${viewport.height}`, false)
    await page.getByRole('link', { name: 'Abrir laboratório' }).click()
    await expect(page.getByTestId('chip-scene').locator('canvas')).toBeVisible()
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width)
    await page.getByRole('link', { name: 'Lei de Amdahl', exact: true }).click()
    await expect(page.getByRole('slider', { name: 'Núcleos', exact: true })).toBeVisible()
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width)
  })
}
