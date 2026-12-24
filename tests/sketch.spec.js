import { expect, test } from '@playwright/test'

function sketch(color) {
  const buffer = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><circle cx="4" cy="4" r="4" fill="${color}"/></svg>`)
  return {
    file: { name: `${color}.svg`, mimeType: 'image/svg+xml', buffer },
    data: `data:image/svg+xml;base64,${buffer.toString('base64')}`
  }
}

const first = sketch('red')
const second = sketch('blue')

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /스케치 구체화/ }).click()
  await page.locator('#file-input').setInputFiles(first.file)
  await expect(page.getByAltText('Original sketch')).toHaveAttribute('src', first.data)
})

test('이전 응답이 늦게 도착해도 새 스케치에 섞이지 않는다', async ({ page }) => {
  let delayed
  await page.route('**/api/enhance-sketch', route => {
    const { image } = route.request().postDataJSON()
    if (image === first.data) {
      delayed = route
      return
    }
    return route.fulfill({ json: { enhancedImage: image } })
  })

  const enhance = page.locator('.enhance-button')
  await enhance.click()
  await expect.poll(() => Boolean(delayed)).toBe(true)
  await page.locator('#file-input').setInputFiles(second.file)
  await expect(page.getByAltText('Original sketch')).toHaveAttribute('src', second.data)
  await expect(enhance).toBeEnabled()
  await delayed.fulfill({ json: { enhancedImage: first.data } })
  await expect(page.getByAltText('Enhanced sketch')).toHaveCount(0)
  await expect(page.locator('.error')).toHaveCount(0)

  await enhance.click()
  await expect(page.getByAltText('Enhanced sketch')).toHaveAttribute('src', second.data)
})

test('이미지가 아닌 파일을 고르면 이전 그림의 전송을 막고 재선택을 허용한다', async ({ page }) => {
  const input = page.locator('#file-input')
  await input.setInputFiles({ name: 'memo.txt', mimeType: 'text/plain', buffer: Buffer.from('memo') })
  await expect(page.getByRole('alert')).toContainText('이미지 파일')
  await expect(page.getByAltText('Original sketch')).toHaveCount(0)
  await expect(page.locator('.enhance-button')).toHaveCount(0)
  await input.setInputFiles(first.file)
  await expect(page.getByAltText('Original sketch')).toHaveAttribute('src', first.data)
  await expect(page.locator('.error')).toHaveCount(0)
})

test('파일 선택을 취소하면 결과를 유지하고 같은 파일을 다시 고르면 초기화한다', async ({ page }) => {
  await page.route('**/api/enhance-sketch', route => route.fulfill({ json: { enhancedImage: first.data } }))
  const input = page.locator('#file-input')
  const result = page.getByAltText('Enhanced sketch')
  await page.locator('.enhance-button').click()
  await expect(result).toHaveAttribute('src', first.data)
  await input.setInputFiles([])
  await expect(result).toHaveAttribute('src', first.data)
  await input.setInputFiles(first.file)
  await expect(result).toHaveCount(0)
  await expect(page.getByAltText('Original sketch')).toHaveAttribute('src', first.data)
})
