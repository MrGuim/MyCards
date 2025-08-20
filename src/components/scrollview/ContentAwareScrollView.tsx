import React, { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { LayoutChangeEvent, ScrollViewProps } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

interface ContentAwareScrollViewProps extends ScrollViewProps {
  /**
   * Whether to force scrolling enabled regardless of content size
   * @default false
   */
  forceScrollEnabled?: boolean;
  /**
   * Whether to hide scroll indicators when scrolling is disabled
   * @default true
   */
  hideIndicatorsWhenDisabled?: boolean;
  /**
   * Callback fired when scroll enabled state changes
   */
  onScrollEnabledChange?: (enabled: boolean) => void;
}

/**
 * A ScrollView that automatically enables/disables scrolling based on content size.
 * If the content fits within the available space, scrolling is disabled.
 * If the content exceeds the available space, scrolling is enabled.
 */
const ContentAwareScrollView = React.forwardRef<
  ScrollView,
  ContentAwareScrollViewProps
>(
  (
    {
      children,
      forceScrollEnabled = false,
      hideIndicatorsWhenDisabled = true,
      onScrollEnabledChange,
      showsVerticalScrollIndicator,
      scrollEnabled: scrollEnabledProp,
      ...props
    },
    ref
  ) => {
    const [scrollEnabled, setScrollEnabled] = useState(false);
    const [availableHeight, setAvailableHeight] = useState(0);
    const [contentHeight, setContentHeight] = useState(0);
    const scrollViewRef = useRef<ScrollView>(null);

    const scrollRef = (ref as React.RefObject<ScrollView>) || scrollViewRef;

    const handleScrollViewLayout = useCallback((event: LayoutChangeEvent) => {
      const { height } = event.nativeEvent.layout;
      setAvailableHeight(height);
    }, []);

    const handleContentSizeChange = useCallback(
      (width: number, height: number) => {
        setContentHeight(height);
      },
      []
    );

    useLayoutEffect(() => {
      if (availableHeight > 0 && contentHeight > 0) {
        const shouldEnableScroll =
          forceScrollEnabled || contentHeight > availableHeight;
        setScrollEnabled(shouldEnableScroll);
        onScrollEnabledChange?.(shouldEnableScroll);
      }
    }, [
      availableHeight,
      contentHeight,
      forceScrollEnabled,
      onScrollEnabledChange
    ]);

    const finalScrollEnabled = scrollEnabledProp ?? scrollEnabled;

    const finalShowsVerticalScrollIndicator =
      showsVerticalScrollIndicator ??
      (hideIndicatorsWhenDisabled ? finalScrollEnabled : true);

    return (
      <ScrollView
        ref={scrollRef}
        scrollEnabled={finalScrollEnabled}
        showsVerticalScrollIndicator={finalShowsVerticalScrollIndicator}
        onLayout={handleScrollViewLayout}
        onContentSizeChange={handleContentSizeChange}
        {...props}>
        {children}
      </ScrollView>
    );
  }
);

ContentAwareScrollView.displayName = 'ContentAwareScrollView';

export default ContentAwareScrollView;
