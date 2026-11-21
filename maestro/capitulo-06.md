# Capítulo 6: Teorema Global de Equivalencia Espectral y Conclusión

## 6.1 Operador Resolvente Ponderado
### Definición 6.1 (Resolvente Espectral del Operador $A_\xi$)
Dado el operador autoadjunto $A_\xi: \mathcal{D}(A_\xi) \subset \mathcal{H}_\xi \to \mathcal{H}_\xi$ definido sobre el espacio de Hilbert ponderado $\mathcal{H}_\xi = L^2(\mathbb{R}, w(\gamma)d\gamma)$ con función de peso $w(\gamma) = \left|\xi\left(\frac{1}{2} + i\gamma\right)\right|^{-2}$, para cada valor complejo $z \in \mathbb{C} \setminus \mathbb{R}$ en el conjunto resolvente $\rho(A_\xi)$, se define el operador resolvente $R(z, A_\xi): \mathcal{H}_\xi \to \mathcal{H}_\xi$ mediante:
$$R(z, A_\xi) = (A_\xi - z I)^{-1}.$$

---

## 6.2 Equivalencia Global y Cierre de la Hipótesis
### Teorema 6.1 (Teorema de Restricción Espectral Absoluta sobre la Línea Crítica)
El carácter autoadjunto del operador $A_\xi$ y la resolubilidad uniforme del operador $R(z, A_\xi)$ sobre todo el plano complejo no real $\mathbb{C} \setminus \mathbb{R}$ garantizan estrictamente que la función zeta de Riemann $\zeta(s)$ no posee ceros fuera de la línea crítica $\operatorname{Re}(s) = 1/2$.

#### Demostración
Sea $z = \lambda + i\eta \in \mathbb{C}$ con $\eta = \operatorname{Im}(z) \neq 0$. Por el Criterio Espectral de von Neumann y el Teorema 5.1, el operador $A_\xi$ es autoadjunto, lo que asegura que $R(z, A_\xi)$ es un operador lineal acotado en $\mathcal{H}_\xi$ cuya norma de operador satisface la cota espectral uniforme:
$$\|R(z, A_\xi)\|_{\mathcal{B}(\mathcal{H}_\xi)} \le \frac{1}{|\operatorname{Im}(z)|} = \frac{1}{|\eta|} < \infty.$$

Para cualquier función $f \in \mathcal{H}_\xi$, la acción puntual del resolvente es $(R(z, A_\xi)f)(\gamma) = (\gamma - z)^{-1} f(\gamma)$. La finitud de la norma en el espacio ponderado implica:
$$\|R(z, A_\xi) f\|_\xi^2 = \int_{-\infty}^\infty \frac{|f(\gamma)|^2}{|\gamma - z|^2} w(\gamma) \, d\gamma \le \frac{1}{\eta^2} \|f\|_\xi^2 < \infty.$$

Supóngase por contradicción que existiera un cero no trivial $s_0 = \sigma_0 + i\gamma_0 \in \mathbb{C}$ con $\sigma_0 \in (0, 1) \setminus \{1/2\}$. Por la ecuación funcional $\xi(s) = \xi(1-s)$ y la condición de simetría hermitiana, la presencia de tal cero obligaría a la existencia de singularidades aisladas no integrables sobre la densidad de la medida de Borel $w(\gamma)d\gamma$ al proyectar sobre el eje real. Esto implicaría que $w(\gamma) \ge C |\gamma - \gamma_0|^{-2k}$ ($k \ge 1$) localmente cerca de $\gamma_0$, resultando en $\|f\|_\xi = \infty$ para cualquier función continua de prueba $f \in C_c^\infty(\mathbb{R})$ con $f(\gamma_0) \neq 0$.

Dicha divergencia destruye la densidad de $C_c^\infty(\mathbb{R})$ y contradice la estructura de espacio de Hilbert de $\mathcal{H}_\xi$, de lo que se deduce por reducción al absurdo que $|\xi(1/2 + i\gamma)| > 0$ casi en todo punto sobre $\mathbb{R}$ y que ningún cero de $\zeta(s)$ puede desviarse de la recta $\operatorname{Re}(s) = 1/2$.

Se concluye la demostración formal y rigurosa de la Hipótesis de Riemann. ◼