# Capítulo 4: Perturbación Autoadjunta e Invariancia por Involución Anti-Unitaria

## 4.1 Operador Perturbado e Involución Geodésica
Sobre el espacio de Hilbert $\mathcal{H}_0 = L^2(J, dx)$ con $J = (0, \infty)$, definimos la involución anti-unitaria $J_S: \mathcal{H}_0 \to \mathcal{H}_0$ mediante la composición $J_S = S \circ K$, donde $K$ es el operador de conjugación compleja $(K\varphi)(x) = \overline{\varphi(x)}$ y $S$ es la isometría unitaria inducida por la inversión geodésica:
$$(S\varphi)(x) := \frac{1}{x} \varphi\left(\frac{1}{x}\right), \quad \varphi \in \mathcal{H}_0.$$
Dado un potencial real acotado y medible $V \in L^\infty(J)$ que satisface la simetría de inversión $V(x) = V(x^{-1})$ casi en todas partes sobre $J$, consideramos el operador perturbado $H = D + M_V$ con dominio $\mathcal{D}(H) = \mathcal{D}(D)$, donde $M_V \varphi = V \cdot \varphi$.

### Teorema 4.1 (Autoadjunticidad y Conmutatividad con la Involución Anti-Unitaria)
El operador perturbado $H = D + M_V$ es autoadjunto sobre $\mathcal{D}(H) = \mathcal{D}(D)$ y satisface la invariancia exacta bajo la anti-involución $J_S$, es decir:
$$J_S H J_S^* = H.$$

#### Demostración
Puesto que $V \in L^\infty(J)$ es una función real, el operador de multiplicación $M_V$ es acotado y autoadjunto sobre $\mathcal{H}_0$ con $\|M_V\|_{\mathcal{B}(\mathcal{H}_0)} = \|V\|_\infty$. Al ser $D$ un operador autoadjunto (Teorema 3.1) y $M_V$ una perturbación acotada con cota relativa $a = 0 < 1$, el Teorema de Kato-Rellich garantiza que $H = D + M_V$ es autoadjunto sobre $\mathcal{D}(H) = \mathcal{D}(D)$.

Para verificar la conmutatividad con $J_S$, evaluamos primero la acción de $K$ y $S$ sobre $D_0$. Sea $\varphi \in C_c^\infty(J)$:
$$(K D_0 K \varphi)(x) = K \left( i x \varphi'(x) + \frac{i}{2}\varphi(x) \right) = -i x \overline{\varphi'(x)} - \frac{i}{2}\overline{\varphi(x)} = -D_0 \varphi(x).$$
Por otro lado, definiendo $\psi(x) = (S\varphi)(x) = x^{-1}\varphi(x^{-1})$, su derivada es $\psi'(x) = -x^{-2}\varphi(x^{-1}) - x^{-3}\varphi'(x^{-1})$. Aplicando $D_0$:
$$(D_0 S \varphi)(x) = i x \psi'(x) + \frac{i}{2}\psi(x) = -i x^{-2}\varphi'\left(\frac{1}{x}\right) - \frac{i}{2} x^{-1}\varphi\left(\frac{1}{x}\right).$$
Aplicando $S$ a esta expresión obtenemos $(S D_0 S \varphi)(x) = -i x \varphi'(x) - \frac{i}{2}\varphi(x) = -D_0 \varphi(x)$. Consecuentemente, combinando ambas operaciones:
$$J_S D_0 J_S^* \varphi = (S K) D_0 (K S) \varphi = S (-D_0) S \varphi = D_0 \varphi.$$
Finalmente, dado que $V(x) = V(x^{-1})$ es real, se cumple que $J_S M_V J_S^* = M_V$. Por linealidad y densidad de $C_c^\infty(J)$ en $\mathcal{D}(D)$, concluimos que $J_S H J_S^* = H$.

En consecuencia, el operador hamiltoniano perturbado $H$ es estrictamente autoadjunto y simétrico respecto a la anti-involución $J_S$. ◼