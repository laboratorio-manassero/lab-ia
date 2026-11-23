# Capítulo 4: Perturbación del Generador de Dilataciones y Simetría por Anti-Involución

## 4.1 Anti-Involución de Inversión Compleja
Sobre el espacio de Hilbert $\mathcal{H}_0 = L^2(J, dx)$ con $J = (0, \infty)$, definimos el operador anti-unitario de involución $J_S: \mathcal{H}_0 \to \mathcal{H}_0$ dado por la composición $J_S = S \circ K$, donde $K \varphi = \overline{\varphi}$ representa la conjugación compleja estándar y $S: \mathcal{H}_0 \to \mathcal{H}_0$ es el operador esférico isométrico de inversión:
$$(S \varphi)(x) := \frac{1}{x} \varphi\left(\frac{1}{x}\right), \quad \varphi \in L^2(J, dx).$$
La aplicación $J_S$ constituye una anti-involución isométrica exacta sobre $\mathcal{H}_0$ que satisface $J_S^2 = I$ y $\langle J_S \varphi, J_S \psi \rangle = \langle \psi, \varphi \rangle$ para todo $\varphi, \psi \in \mathcal{H}_0$.

### Teorema 4.1 (Autoadjunticidad y Simetría $J_S$ del Hamiltoniano Perturbado)
Sea $V: J \to \mathbb{R}$ una función medible real tal que el operador de multiplicación $M_V \varphi = V \cdot \varphi$ es relativamente acotado respecto al generador de dilataciones $D$ con cota infinitesimal $a < 1$. Entonces, el operador perturbado $H = D + M_V$ con dominio $\mathcal{D}(H) = \mathcal{D}(D)$ es autoadjunto en $L^2(J, dx)$. Además, si el potencial satisface $V(x^{-1}) = V(x)$ casi en todas partes, $H$ conmuta con la anti-involución $J_S$, cumpliendo $J_S H J_S^* = H$.

#### Demostración
Dado que el operador $D$ es autoadjunto sobre $\mathcal{D}(D) \subset L^2(J, dx)$ en virtud del Teorema 3.1, y $M_V$ es un operador simétrico por la condición de realidad de $V(x)$, la autoadjunticidad esencial y la igualdad de dominios $\mathcal{D}(H) = \mathcal{D}(D)$ para el operador suma $H = D + M_V$ se derivan directamente de la aplicación del Teorema de Kato-Rellich.

Para establecer la invariancia bajo la anti-involución $J_S$, tomamos $\varphi \in C_c^\infty(J)$. Evaluamos explícitamente la acción del operador de inversión $S$ sobre el operador libre $D_0 \varphi$:
$$(S D_0 \varphi)(x) = \frac{1}{x} \left[ i \left( y \frac{d\varphi}{dy}(y) + \frac{1}{2}\varphi(y) \right) \right]_{y = 1/x} = \frac{i}{x} \left( \frac{1}{x} \varphi'\left(\frac{1}{x}\right) + \frac{1}{2} \varphi\left(\frac{1}{x}\right) \right).$$
Por otro lado, derivando directamente la composición $(S \varphi)(x) = \frac{1}{x}\varphi(1/x)$, obtenemos:
$$D_0 (S \varphi)(x) = i \left( x \frac{d}{dx} \left[ \frac{1}{x} \varphi\left(\frac{1}{x}\right) \right] + \frac{1}{2x} \varphi\left(\frac{1}{x}\right) \right) = i \left( -\frac{1}{x} \varphi\left(\frac{1}{x}\right) - \frac{1}{x^2} \varphi'\left(\frac{1}{x}\right) + \frac{1}{2x} \varphi\left(\frac{1}{x}\right) \right).$$
Reagrupando términos, resulta la identidad anticonmutativa $D_0 (S \varphi)(x) = - (S D_0 \varphi)(x)$. Como la conjugación compleja $K$ satisface $K D_0 K = -D_0$ debido al factor imaginario $i$, la composición $J_S = S \circ K$ satisface:
$$J_S D_0 J_S^* = (S \circ K) D_0 (K \circ S) = S (-D_0) S = D_0.$$
Por extensión por densidad, $J_S D J_S^* = D$. Finalmente, la hipótesis $V(x^{-1}) = V(x)$ implica $S M_V S = M_V$, y siendo $V$ real se cumple $K M_V K = M_V$, lo cual garantiza $J_S M_V J_S^* = M_V$. Concluimos que $J_S H J_S^* = H$. ◼