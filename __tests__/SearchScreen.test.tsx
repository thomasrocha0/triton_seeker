import React from 'react'
import { render } from '@testing-library/react-native'
import SearchScreen from '@/app/(tabs)/search'

describe('SearchScreen', () => {
  it('renders without crashing', () => {
    const { root } = render(<SearchScreen />)
    expect(root).toBeTruthy()
  })
})
