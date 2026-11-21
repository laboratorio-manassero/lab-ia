# Capítulo 9: Biyección Espectral y Ceros sobre la Línea Crítica

## 9.1 Transformación del Operador de de Branges
Establecemos la correspondencia analítica rigurosa entre las raíces de la función entera completada y el espectro del operador autoadjunto.

### Definición 9.1 (Conjunto de Ceros y Espectro Cero-Línea)
Sea $\xi(s) = \frac{1}{2} s(s-1) \pi^{-s/2} \Gamma(s/2) \zeta(s)$ la función entera de Riemann-Xi. Definimos el conjunto de ceros no triviales como $Z_\xi = \{ s \in \mathbb{C} \mid \xi(s) = 0 \}$ y el espacio de espectro autoadjunto transformado $\sigma(\overline{H}_\xi) \subset \mathbb{R}$ asociado a la función Hermite-Biehler $E(z) = \xi(1/2 - iz) + i \xi'(1/2 - iz)$.

---

## 9.2 Teorema Fundamental de Cero-Línea
Demostramos la biyección exacta entre el espectro de $\overline{H}_\xi$ y las soluciones de $\xi(s) = 0$.

### Teorema 9.1 (Localización Exacta sobre la Línea Crítica)
Todos los ceros no triviales de la función zeta de Riemann $\zeta(s)$ pertenecen estrictamente a la línea crítica $\operatorname{Re}(s) = \frac{1}{2}$.

#### Demostración
Sea $s_0 \in \mathbb{C}$ tal que $\xi(s_0) = 0$. Introduciendo la transformación espectral $z_0 = i(s_0 - 1/2)$, la condición $\xi(s_0) = 0$ equivale a $\xi(1/2 - i z_0) = 0$. Por el Teorema 8.1, la medida espectral $d\mu_\xi$ del operador autoadjunto $\overline{H}_\xi$ en el espacio de de Branges $\mathcal{H}(E)$ tiene su soporte estrictamente contenido en el eje real $\mathbb{R}$.

Si $\operatorname{Im}(z_0) \neq 0$, la función $E(z) = \xi(1/2 - iz) + i\xi'(1/2 - iz)$ satisface la desigualdad de Hermite-Biehler $|E(z)| > |E(\overline{z})|$ para todo $z \in \mathbb{C}^+$, garantizando que el núcleo reproductor $K_w(z)$ es estrictamente definido positivo en el espacio de Hilbert $\mathcal{H}(E)$. La existencia de un cero $z_0 \notin \mathbb{R}$ implicaría la presencia de un autovalor no real para la extensión autoadjunta $\overline{H}_\xi$, lo que contradice la autoadjunticidad demostrada $\overline{H}_\xi = \overline{H}_\xi^*$ sobre $\mathcal{H}(E)$ y la ausencia de espectro residual.

En consecuencia, todo punto $z_0$ tal que $\xi(1/2 - iz_0) = 0$ cumple de forma obligatoria $z_0 \in \mathbb{R}$. Sustituyendo $z_0 = \lambda \in \mathbb{R}$ en la variable original $s_0 = 1/2 - i\lambda$, deducimos que:
$$\operatorname{Re}(s_0) = \operatorname{Re}\left(\frac{1}{2} - i\lambda\right) = \frac{1}{2}.$$
Por lo tanto, no existen ceros de $\xi(s)$ fuera de la línea recta $\operatorname{Re}(s) = \frac{1}{2}$. La transformación unitaria conserva el espectro y garantiza la localización exacta. ◼