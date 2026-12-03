/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TerraProvider } from '@/src/app/providers/TerraProvider';
import { TerraRouter } from '@/src/app/router';

export default function App() {
  return (
    <TerraProvider>
      <TerraRouter />
    </TerraProvider>
  );
}
