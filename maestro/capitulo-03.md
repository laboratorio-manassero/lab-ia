# Capítulo 3: El Potencial Perturbativo de Riemann y Operadores Autoadjuntos

## 3.1 El Potencial Modificado en la Línea Crítica
Sobre el espacio de Hilbert $\mathcal{H} = L^2(\mathbb{R}, dt)$ obtenido mediante el isomorfismo logarítmico del Capítulo 2, consideramos la acción del operador libre transformado $\tilde{H}_0 = -e^{-2t}\left(\frac{d^2}{dt^2} - 2\frac{d}{dt} + \frac{3}{4}\right)$ sobre el dominio denso $C_c^\infty(\mathbb{R})$.

### Definición 3.1 (Potencial Perturbativo Regularizado)
Sea $V: \mathbb{R} \to \mathbb{R}$ una función real, medible y acotada casi en todas partes sobre $\mathbb{R}$, tal que $V \in L^\infty(\mathbb{R}, dt)$. Definimos el operador lineal perturbativo de multiplicación $V: L^2(\mathbb{R}, dt) \to L^2(\mathbb{R}, dt)$ mediante la regla de asignación puntual $(V h)(t) = V(t) h(t)$ para todo $h \in L^2(\mathbb{R}, dt)$.

---

## 3.2 Perturbación Acotada y Estabilidad Espectral
Analizamos la conservación de la autoadjunticidad del operador perturbado $H = \tilde{H}_0 + V$ sobre la representación logarítmica de la línea crítica.

### Teorema 3.1 (Criterio de Kato-Rellich para Perturbaciones Acotadas)
Sea $\tilde{H}_0$ la extensión autoadjunta del operador libre transformado en $\mathcal{H} = L^2(\mathbb{R}, dt)$ con dominio $\mathcal{D}(\tilde{H}_0) = H^2(\mathbb{R}, dt)$, donde $H^2(\mathbb{R}, dt)$ denota el espacio de Sobolev de orden 2. Si $V \in L^\infty(\mathbb{R}, dt)$ es un potencial real acotado, entonces el operador perturbado $H = \tilde{H}_0 + V$ definido sobre el dominio $\mathcal{D}(H) = \mathcal{D}(\tilde{H}_0)$ es autoadjunto sobre $\mathcal{H}$ y es esencialmente autoadjunto sobre cualquier núcleo denso de $\tilde{H}_0$.

#### Demostración
Puesto que $V(t)$ es una función de valor real casi en todas partes, para cada elemento $h \in \mathcal{H}$ el producto escalar satisface:
$$\langle V h, h \rangle_{\mathcal{H}} = \int_{-\infty}^\infty V(t) |h(t)|^2 \, dt \in \mathbb{R},$$
lo cual garantiza que el operador $V$ es simétrico. Adicionalmente, el operador $V$ es acotado en la norma del espacio de Hilbert $\mathcal{H}$, ya que:
$$\|V h\|_{\mathcal{H}}^2 = \int_{-\infty}^\infty |V(t)|^2 |h(t)|^2 \, dt \le \|V\|_\infty^2 \int_{-\infty}^\infty |h(t)|^2 \, dt = \|V\|_\infty^2 \|h\|_{\mathcal{H}}^2.$$
Consecuentemente, se cumple la desigualdad de acotación $\|V h\|_{\mathcal{H}} \le \|V\|_\infty \|h\|_{\mathcal{H}}$. Para todo $\epsilon > 0$, la condición de relativa pequeñez del Teorema de Kato-Rellich $\|V h\|_{\mathcal{H}} \le a \|\tilde{H}_0 h\|_{\mathcal{H}} + b \|h\|_{\mathcal{H}}$ se satisface de forma trivial con constantes $a = 0 < 1$ y $b = \|V\|_\infty < \infty$. Por la aplicación directa del Teorema de Kato-Rellich, se concluye que el operador sumando $H = \tilde{H}_0 + V$ en el dominio $\mathcal{D}(H) = \mathcal{D}(\tilde{H}_0)$ es autoadjunto y auto-perteneciente a la clase de operadores cerrados en $\mathcal{H}$. ◼